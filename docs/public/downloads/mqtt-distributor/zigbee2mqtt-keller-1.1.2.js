/*
 * Zigbee2MQTT Keller -> gemeinsame ioBroker-Datenpunkte, Version 1.1.2
 * In ioBroker unter Skripte als JavaScript einfügen.
 * MQTT-Adapter mqtt.0, kein mqtt-client-Adapter erforderlich.
 * Nach dem Prinzip der UGSo-MQTT-Vorlage: Bool, ack-Rückweg, Vorschau, Sicherung.
 * Start/Empfang senden keine MQTT-Befehle. IDs und fremde Objekte bleiben erhalten.
 */
'use strict';

const CONFIG = Object.freeze({
    MQTT_INSTANCE: 'mqtt.0',
    BASE_TOPIC: 'zigbee2mqtt-keller',
    ROOT: '0_userdata.0.zigbee2mqtt_keller',
    MODE: 'apply', // preview = nur protokollieren; apply = eigene Datenpunkte aktualisieren.
    ENABLE_COMMANDS: true, // Nur neue gezielte Schreibzugriffe mit ack=false senden Befehle.
    REPAIR_LEGACY_OBJECTS: true, // Sichert/repariert das exakt bekannte mixed-Fehlformat aus 1.0/1.1.
    MAX_STATES: 5000,
});

function booleanValue(value) {
    if (value === true || value === 'ON' || value === 'on') return true;
    if (value === false || value === 'OFF' || value === 'off') return false;
    return undefined;
}

function booleanFeature(feature) {
    return feature?.type === 'binary' && booleanValue(feature.value_on) === true && booleanValue(feature.value_off) === false ||
        feature?.type === 'enum' && feature.values?.length === 2 && feature.values.includes('ON') && feature.values.includes('OFF');
}

function findFeature(features, wanted, path = []) {
    for (const feature of Array.isArray(features) ? features : []) {
        if (!feature || typeof feature !== 'object') continue;
        const next = feature.property ? [...path, feature.property] : path;
        if (next.length > 8) continue;
        if (JSON.stringify(next) === JSON.stringify(wanted)) return feature;
        const child = findFeature(feature.features, wanted, next);
        if (child) return child;
    }
    return undefined;
}

function measurementMetadata(path, feature, type, writable) {
    if (type !== 'number' || writable || feature?.type !== 'numeric') return null;
    const rules = {
        power: ['value.power', ['W', 'kW']],
        energy: ['value.energy', ['Wh', 'kWh', 'MWh']],
        energy_month: ['value.energy', ['Wh', 'kWh', 'MWh']],
        energy_today: ['value.energy', ['Wh', 'kWh', 'MWh']],
        energy_yesterday: ['value.energy', ['Wh', 'kWh', 'MWh']],
        output_energy_month: ['value.energy', ['Wh', 'kWh', 'MWh']],
        output_energy_today: ['value.energy', ['Wh', 'kWh', 'MWh']],
        total_energy: ['value.energy', ['Wh', 'kWh', 'MWh']],
        total_output_energy: ['value.energy', ['Wh', 'kWh', 'MWh']],
        voltage: ['value.voltage', ['V', 'mV']],
        current: ['value.current', ['A', 'mA']],
        temperature: ['value.temperature', ['°C', '°F', 'K']],
        device_temperature: ['value.temperature', ['°C', '°F', 'K']],
        humidity: ['value.humidity', ['%']],
        battery: ['value.battery', ['%']],
        frequency: ['value.frequency', ['Hz']],
        pressure: ['value.pressure', ['hPa', 'kPa', 'Pa', 'bar']],
        illuminance: ['value.brightness', ['lx', 'lux']],
        linkquality: ['value', ['lqi']],
    };
    const rule = rules[path.at(-1)];
    return rule && rule[1].includes(feature.unit) ? { role: rule[0], unit: feature.unit } : null;
}

function segment(text) {
    // Eindeutig: Punkt, Unterstrich, Slash und Sonderzeichen können nicht kollidieren.
    return String(text).replace(/[^A-Za-z0-9-]/gu, c =>
        '_' + c.codePointAt(0).toString(16).toUpperCase() + '_');
}

function leaves(value, path = [], out = []) {
    if (path.length > 8 || out.length >= 256 || value === null) return out;
    if (Array.isArray(value)) out.push({ path, value: JSON.stringify(value) });
    else if (typeof value === 'object') {
        for (const [key, child] of Object.entries(value)) {
            if (!['__proto__', 'constructor', 'prototype'].includes(key)) leaves(child, [...path, key], out);
        }
    } else if (['string', 'boolean', 'number'].includes(typeof value) &&
               (typeof value !== 'number' || Number.isFinite(value))) out.push({ path, value });
    return out;
}

function exposedControls(features, path = [], out = [], parentWritable = true) {
    for (const feature of Array.isArray(features) ? features : []) {
        if (!feature || typeof feature !== 'object') continue;
        const property = typeof feature.property === 'string' ? feature.property : '';
        if (['__proto__', 'constructor', 'prototype'].includes(property)) continue;
        const next = property ? [...path, property] : path;
        if (next.length > 8) continue;
        const writable = parentWritable && (feature.access === undefined || (feature.access & 2) === 2);
        if (Array.isArray(feature.features)) exposedControls(feature.features, next, out, writable);
        else if (property && writable && Number.isInteger(feature.access) && (feature.access & 2) === 2 &&
                 ['numeric', 'binary', 'enum', 'text'].includes(feature.type)) out.push({ path: next, feature });
    }
    return out;
}

function commandValue(feature, value) {
    if (booleanFeature(feature)) {
        if (typeof value !== 'boolean') throw new Error('Boolescher Wert true/false erforderlich');
        return value ? feature.value_on ?? 'ON' : feature.value_off ?? 'OFF';
    }
    if (feature.type === 'numeric') {
        if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error('Zahlenwert erforderlich');
        if (typeof feature.value_min === 'number' && value < feature.value_min) throw new Error('Wert unter Minimum');
        if (typeof feature.value_max === 'number' && value > feature.value_max) throw new Error('Wert über Maximum');
    } else if (feature.type === 'enum') {
        if (!Array.isArray(feature.values) || !feature.values.includes(value)) throw new Error('Ungültiger Auswahlwert');
    } else if (feature.type === 'binary') {
        if (value !== feature.value_on && value !== feature.value_off) throw new Error('Ungültiger Ein-/Aus-Wert');
    } else if (typeof value !== 'string' || value.length > 1024) throw new Error('Text bis 1024 Zeichen erforderlich');
    return value;
}

function payloadFor(path, value) {
    let result = value;
    for (let i = path.length - 1; i >= 0; i--) result = { [path[i]]: result };
    return JSON.stringify(result);
}

async function start(api, config = CONFIG) {
    if (!/^mqtt\.\d+$/.test(config.MQTT_INSTANCE)) throw new Error('MQTT_INSTANCE muss mqtt.<Nummer> sein');
    if (!config.ROOT.startsWith('0_userdata.0.')) throw new Error('Separaten Zielordner unter 0_userdata.0 verwenden');
    if (!['preview', 'apply'].includes(config.MODE)) throw new Error('MODE muss preview oder apply sein');
    const owner = 'ugso-z2m-json-v1';
    const metadata = new Map();
    const seenDevices = new Map();
    const controls = new Map();
    const knownStates = new Map();
    const sourceObjects = new Map();
    const subscriptions = [];
    const pending = new Map();
    const received = new Map();
    const timers = new Set();
    const previewed = new Set();
    const backupId = config.ROOT + '_helper.backup';
    const started = Date.now();
    let stopped = false;
    let queue = Promise.resolve();
    let queued = 0;
    const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const sourceRoot = config.SOURCE_ID_PREFIX || config.MQTT_INSTANCE + '.' + config.BASE_TOPIC.replace(/\//g, '.') + '.';
    const sourcePattern = new RegExp('^' + escapeRegExp(sourceRoot));
    const commandPattern = new RegExp('^' + escapeRegExp(config.ROOT) + '\\.devices\\..+\\.values\\.');

    function enqueue(task) {
        if (stopped || queued >= 200) return Promise.resolve();
        queued++;
        queue = queue.then(() => stopped ? undefined : task()).catch(error => {
            api.log('Z2M Keller: ' + error.message, 'warn');
        }).finally(() => { queued--; });
        return queue;
    }

    function legacyObject(id, object) {
        return config.REPAIR_LEGACY_OBJECTS === true && object?._id === id && object.type === 'state' &&
            id.startsWith(config.ROOT + '.devices.') && id.includes('.values.') &&
            object.common?.type === 'mixed' && object.common.role === 'state' && object.common.name === id &&
            Object.prototype.hasOwnProperty.call(object.common, 'val') && object.common.ack === true &&
            object.native && Object.keys(object.native).length === 0 && /^system\.adapter\.javascript\.\d+$/.test(object.from || '');
    }

    async function backupObject(id, object, state) {
        const backupObject = await api.getObjectAsync(backupId);
        let journal = { format: 'ugso-z2m-json-backup', version: 1, root: config.ROOT, entries: {} };
        if (backupObject) {
            if (backupObject.native?.jsonBridge !== owner) throw new Error('Fremdes Sicherungsobjekt bleibt erhalten');
            const stored = await api.getStateAsync(backupId);
            journal = JSON.parse(stored?.val || 'null');
            if (journal?.format !== 'ugso-z2m-json-backup' || journal.root !== config.ROOT || !journal.entries) throw new Error('Sicherungsformat prüfen');
        } else {
            await api.createStateAsync(backupId, JSON.stringify(journal), false,
                { name: 'Sicherung vor gemeinsamer Bool-Datenpunktlogik 1.1.0', type: 'string', role: 'json', read: true, write: false }, { jsonBridge: owner });
        }
        if (Object.prototype.hasOwnProperty.call(journal.entries, id)) return;
        journal.entries[id] = { object, state: state || null, savedAt: new Date().toISOString() };
        const value = JSON.stringify(journal);
        await api.setStateAsync(backupId, { val: value, ack: true });
        if ((await api.getStateAsync(backupId))?.val !== value) throw new Error('Sicherung konnte nicht bestätigt werden');
    }

    async function ensure(id, common, native, initial = null, measurement = null) {
        const cached = knownStates.get(id);
        const measurementKey = measurement ? measurement.role + '\0' + measurement.unit : '';
        if (cached?.type === common.type && cached.write === common.write && cached.measurementKey === measurementKey) return cached.type;
        if (knownStates.size >= config.MAX_STATES) throw new Error('Datenpunktlimit erreicht');
        let existing = await api.getObjectAsync(id);
        const legacy = legacyObject(id, existing);
        if (existing) {
            if (!legacy && (existing.type !== 'state' || existing.native?.jsonBridge !== owner ||
                existing.native.topic !== native.topic || JSON.stringify(existing.native.path) !== JSON.stringify(native.path))) {
                throw new Error('Vorhandener fremder Datenpunkt bleibt unverändert: ' + id);
            }
        }
        if (config.MODE === 'preview') {
            if (!previewed.has(id)) api.log('Vorschau: ' + id + ' -> ' + common.type + ', write=' + common.write, 'info');
            previewed.add(id);
            return common.type;
        }
        const roleRepair = existing && common.role === 'switch' && ['state', 'text', 'indicator', 'sensor.switch'].includes(existing.common.role);
        const genericRole = existing && [undefined, '', 'state', 'value', 'text'].includes(existing.common.role);
        const measurementRoleRepair = measurement && genericRole && existing.common.role !== measurement.role;
        const measurementUnitRepair = measurement && existing && !existing.common.unit;
        if (existing && (legacy || roleRepair || measurementRoleRepair || measurementUnitRepair ||
                         existing.common.type !== common.type || existing.common.write !== common.write)) {
            const converting = existing.common.type === 'string' && common.type === 'boolean';
            if (existing.common.type !== common.type && !converting && !legacy) return existing.common.type;
            const oldState = await api.getStateAsync(id);
            const converted = oldState?.val == null ? null : common.type === 'boolean' ? booleanValue(oldState.val) : oldState.val;
            if (converted === undefined || converted !== null && typeof converted !== common.type) throw new Error('Unbekannter alter Wert bleibt erhalten: ' + id);
            await backupObject(id, existing, oldState);
            const updated = { ...existing,
                common: legacy ? { ...existing.common, ...common } : { ...existing.common, type: common.type, write: common.write,
                    role: measurement ? measurementRoleRepair ? measurement.role : existing.common.role : common.role },
                native: legacy ? { ...existing.native, jsonBridge: owner, ...native } : existing.native };
            // Nur fehlende Einheiten ergänzen. Explizite individuelle Einheiten/Rollen bleiben erhalten.
            if (measurementUnitRepair) updated.common.unit = measurement.unit;
            if (legacy) { delete updated.common.val; delete updated.common.ack; }
            if (common.type === 'boolean') updated.common.states = { true: 'Ein', false: 'Aus' };
            try { await api.setObjectAsync(id, updated); }
            catch { throw new Error('Eigener Datenpunkt muss auf Typ ' + common.type + ' / write=' + common.write +
                ' umgestellt werden: ' + id + '. Objektänderung im JavaScript-Adapter nicht freigegeben; Einstellungen bleiben unverändert.'); }
            const verified = await api.getObjectAsync(id);
            if (verified?.common?.type !== common.type || verified.common.write !== common.write) throw new Error('Objektänderung nicht bestätigt: ' + id);
            if ((converting || legacy) && oldState) await api.setStateAsync(id, { val: converted, ack: oldState.ack === true, q: oldState.ack === true ? oldState.q || 0 : 0x82 });
            existing = verified;
        } else if (!existing) {
            // Ein Objekt als zweiter Parameter wird von ioBroker als common-Definition interpretiert.
            // Deshalb ausschließlich einen skalaren/null Anfangswert übergeben.
            await api.createStateAsync(id, initial, false, common, { jsonBridge: owner, ...native });
            existing = await api.getObjectAsync(id);
            if (existing?.common?.type !== common.type || existing.common.role !== common.role ||
                existing.native?.jsonBridge !== owner) throw new Error('Neuanlage ohne korrekte Typ-/Rollenmetadaten: ' + id);
        }
        const type = existing?.common?.type || common.type;
        knownStates.set(id, { type, write: common.write, measurementKey });
        return type;
    }

    async function prepareControls(name, topic) {
        if (!config.ENABLE_COMMANDS) return;
        const features = exposedControls(metadata.get(name) || []);
        for (const control of features) {
            const f = control.feature;
            const id = `${config.ROOT}.devices.${segment(name)}.values.${control.path.map(segment).join('.')}`;
            const type = booleanFeature(f) ? 'boolean' : f.type === 'numeric' ? 'number' : f.type === 'binary' ? typeof f.value_on : 'string';
            if (!['number', 'boolean', 'string'].includes(type)) continue;
            const common = { name: f.label || control.path.join(' / '), type, role: type === 'boolean' ? 'switch' : type === 'number' ? 'level' : 'state', read: true, write: true,
                desc: 'Gemeinsamer Ist-/Befehlsdatenpunkt: ack=false sendet, neue MQTT-Rückmeldung bestätigt mit ack=true.' };
            if (typeof f.unit === 'string') common.unit = f.unit;
            if (typeof f.value_min === 'number') common.min = f.value_min;
            if (typeof f.value_max === 'number') common.max = f.value_max;
            if (typeof f.value_step === 'number') common.step = f.value_step;
            if (f.type === 'enum') common.states = Object.fromEntries((f.values || []).map(v => [String(v), String(v)]));
            if (f.type === 'binary') common.states = { [String(f.value_on)]: 'Ein', [String(f.value_off)]: 'Aus' };
            if (type === 'boolean') common.states = { true: 'Ein', false: 'Aus' };
            const actualType = await ensure(id, common, { topic, path: control.path, kind: 'value' });
            if (actualType !== type) continue;
            controls.set(id, { ...control, topic });
        }
    }

    async function receive(id, state) {
        if (!state || state.ack !== true || state.q && state.q !== 0) return;
        let object = sourceObjects.get(id);
        if (!object) {
            object = await api.getObjectAsync(id);
            if (!object) return;
            sourceObjects.set(id, object);
        }
        // native.topic stammt vom MQTT-Adapter. Keine verlustbehaftete Rückwandlung von Punkt-IDs.
        const topic = object.native?.topic;
        if (typeof topic !== 'string' || !topic.startsWith(config.BASE_TOPIC + '/')) return;
        const name = topic.slice(config.BASE_TOPIC.length + 1);
        let data = state.val;
        if (typeof data === 'string') {
            if (data.length > 1024 * 1024) return;
            try { data = JSON.parse(data); } catch { return; }
        }
        if (name === 'bridge/devices' && Array.isArray(data)) {
            metadata.clear();
            controls.clear();
            for (const device of data) {
                if (typeof device?.friendly_name === 'string' && device.type !== 'Coordinator') {
                    metadata.set(device.friendly_name, device.definition?.exposes || []);
                }
            }
            // Später eintreffende Metadaten auf den letzten echten MQTT-Snapshot anwenden.
            // Keine aktive Abfrage und keine Befehle; offene Befehle behalten die Frischeprüfung.
            for (const [sourceId, sourceObject] of sourceObjects) {
                const device = sourceObject.native?.topic?.slice(config.BASE_TOPIC.length + 1);
                if (seenDevices.has(device)) await receive(sourceId, await api.getStateAsync(sourceId));
            }
            return;
        }
        if (!name || name === 'bridge' || name.startsWith('bridge/') || /\/(set|get|availability)(\/|$)/.test(name) ||
            !data || typeof data !== 'object' || Array.isArray(data)) return;
        seenDevices.set(name, topic);
        await prepareControls(name, topic);
        for (const leaf of leaves(data)) {
            if (!leaf.path.length) continue;
            const target = `${config.ROOT}.devices.${segment(name)}.values.${leaf.path.map(segment).join('.')}`;
            const feature = findFeature(metadata.get(name), leaf.path);
            const asBoolean = booleanFeature(feature) || !feature && /^state(?:_.+)?$/.test(leaf.path.at(-1)) && booleanValue(leaf.value) !== undefined;
            const value = asBoolean ? booleanValue(leaf.value) : leaf.value;
            if (value === undefined) continue;
            const type = typeof value;
            const writable = config.ENABLE_COMMANDS && controls.has(target);
            const common = { name: leaf.path.join(' / '), type, role: type === 'boolean' ? writable ? 'switch' : 'indicator' :
                type === 'number' ? writable ? 'level' : 'value' : 'text', read: true, write: writable };
            if (type === 'boolean') common.states = { true: 'Ein', false: 'Aus' };
            const measurement = measurementMetadata(leaf.path, feature, type, writable);
            if (measurement) Object.assign(common, measurement);
            const existingType = await ensure(target, common, { topic, path: leaf.path, kind: 'value' }, value, measurement);
            if (existingType !== type) {
                api.log('Z2M Keller: Typwechsel übersprungen; Datenpunkt bleibt erhalten: ' + target, 'warn');
                continue;
            }
            if (config.MODE !== 'apply') continue;
            const wait = pending.get(target);
            if (wait && (!Number.isFinite(state.ts) || state.ts <= wait.sourceTs || state.ts < wait.time)) continue;
            if (wait) { clearTimeout(wait.timer); timers.delete(wait.timer); pending.delete(target); }
            received.set(target, state.ts || 0);
            await api.setStateChangedAsync(target, { val: value, ack: true, q: 0 });
        }
    }

    async function command(event) {
        if (!event.state || event.state.ack !== false || event.state.q && event.state.q !== 0 || !Number.isFinite(event.state.ts) ||
            event.state.ts < started || Date.now() - event.state.ts > 10000 || stopped || config.MODE !== 'apply') return;
        const control = controls.get(event.id);
        if (!control || !config.ENABLE_COMMANDS) return;
        const value = commandValue(control.feature, event.state.val);
        const alive = await api.getStateAsync('system.adapter.' + config.MQTT_INSTANCE + '.alive');
        if (!alive || alive.val !== true) throw new Error('MQTT-Adapter läuft nicht; Befehl wird nicht gespeichert/wiederholt');
        if (stopped) return;
        const topic = control.topic + '/set';
        const message = payloadFor(control.path, value);
        const previous = pending.get(event.id);
        if (previous) { clearTimeout(previous.timer); timers.delete(previous.timer); }
        const wait = { time: Date.now(), sourceTs: received.get(event.id) || 0, requested: event.state.val };
        wait.timer = setTimeout(() => {
            timers.delete(wait.timer);
            if (!stopped && pending.get(event.id) === wait) enqueue(async () => {
                if (pending.get(event.id) !== wait || stopped) return;
                await api.setStateAsync(event.id, { val: wait.requested, ack: false, q: 0x80 });
                api.log('Z2M Keller: Nach 30 Sekunden keine neue Rückmeldung: ' + event.id, 'warn');
            });
        }, 30000);
        pending.set(event.id, wait);
        timers.add(wait.timer);
        await new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error('Keine MQTT-Adapterantwort; kein automatischer Wiederholversuch')), 5000);
            api.sendTo(config.MQTT_INSTANCE, 'sendMessage2Client', { topic, message, retain: false }, result => {
                clearTimeout(timer);
                if (result?.error) reject(new Error(String(result.error)));
                else if (result?.result === true) resolve();
                else reject(new Error('MQTT-Adapter hat die Annahme nicht bestätigt'));
            });
        });
        // Keine lokale Bestätigung: ack=true kommt ausschließlich durch eine neue MQTT-Rückmeldung.
    }

    subscriptions.push(api.on({ id: sourcePattern, change: 'any', ack: true }, event => enqueue(() => receive(event.id, event.state))));
    subscriptions.push(api.on({ id: commandPattern, change: 'any', ack: false }, event => enqueue(() => command(event))));
    const stop = () => { stopped = true; for (const timer of timers) clearTimeout(timer); timers.clear(); };
    api.onStop(stop, 1000);
    const ids = [];
    api.$(sourceRoot + '*').each(id => { ids.push(id); });
    // Erst Metadaten, dann letzte Zustände lesen. Kein /get, kein /set beim Start.
    ids.sort((a, b) => Number(b.endsWith('.bridge.devices')) - Number(a.endsWith('.bridge.devices')));
    for (const id of ids) await enqueue(async () => receive(id, await api.getStateAsync(id)));
    api.log('Z2M Keller: aktiv; Version 1.1.2; Quelle ' + config.MQTT_INSTANCE + ', Ziel ' + config.ROOT + '. Keine Startbefehle.', 'info');
    return { idle: () => queue, stop: () => { stop(); for (const subscription of subscriptions) api.unsubscribe(subscription); } };
}

if (typeof module !== 'undefined' && module.exports && typeof createStateAsync === 'undefined') {
    module.exports = { CONFIG, segment, leaves, exposedControls, commandValue, payloadFor, booleanValue, measurementMetadata, start };
} else {
    start({
        getObjectAsync: async id => existsObject(id) ? getObject(id) : undefined,
        getStateAsync: async id => existsState(id) ? getState(id) : undefined,
        setObjectAsync: (id, object) => new Promise((resolve, reject) => setObject(id, object, error => error ? reject(new Error(String(error))) : resolve())),
        createStateAsync, setStateAsync, setStateChangedAsync, on, onStop, unsubscribe, $, sendTo, log,
    })
        .catch(error => log('Z2M Keller: Start fehlgeschlagen: ' + error.message, 'error'));
}
