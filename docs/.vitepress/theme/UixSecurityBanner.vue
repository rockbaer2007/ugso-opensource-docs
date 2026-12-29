<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import uixMetadata from '../../public/projects/uix/uix-docs.json'

const route = useRoute()
const visible = computed(() => /^\/(?:(?:en|fr)\/)?projects\/uix(?:\/|$)/.test(route.path))
const copy = computed(() => route.path.startsWith('/en/')
  ? { title: `Current stable version: UIX ${uixMetadata.stable_version}`, text: 'Older release and beta numbers below describe historical changes or feature introductions. The security changes introduced in 10.0.0 still apply: back up and review the migration guidance before upgrading.', link: 'Historical security release 10.0.0 and migration' }
  : route.path.startsWith('/fr/')
    ? { title: `Version stable actuelle : UIX ${uixMetadata.stable_version}`, text: 'Les anciens numéros de version et de bêta ci-dessous indiquent des changements historiques ou l’introduction de fonctions. Les changements de sécurité introduits en 10.0.0 restent applicables : sauvegardez et consultez les conseils de migration avant la mise à jour.', link: 'Version de sécurité historique 10.0.0 et migration' }
    : { title: `Aktuelle stabile Version: UIX ${uixMetadata.stable_version}`, text: 'Ältere Release- und Beta-Nummern unten bezeichnen historische Änderungen oder die Einführung von Funktionen. Die Sicherheitsänderungen aus 10.0.0 gelten weiterhin: Vor einem Update sichern und die Migrationshinweise beachten.', link: 'Historisches Sicherheitsrelease 10.0.0 und Migration' })
</script>

<template>
  <aside v-if="visible" class="uix-security-banner" role="note" :aria-label="copy.title">
    <strong>{{ copy.title }}</strong>
    <span>{{ copy.text }}</span>
    <a href="https://github.com/Lint-Free-Technology/uix/releases/tag/v10.0.0" target="_blank" rel="noopener noreferrer">{{ copy.link }}</a>
  </aside>
</template>

<style scoped>
.uix-security-banner {
  display: grid;
  gap: 6px;
  margin-bottom: 24px;
  padding: 14px 18px;
  border: 1px solid var(--vp-c-warning-2);
  border-left-width: 5px;
  border-radius: 8px;
  background: var(--vp-c-warning-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.uix-security-banner a { color: var(--vp-c-text-1); text-decoration: underline; font-weight: 600; }
.uix-security-banner a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
</style>
