<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const visible = computed(() => /^\/(?:(?:en|fr)\/)?projects\/uix(?:\/|$)/.test(route.path))
const copy = computed(() => route.path.startsWith('/en/')
  ? { title: 'UIX security update', text: 'Upgrade to UIX 10.0.0 or later. Back up first and review the required configuration changes.', link: 'Release notes and migration' }
  : route.path.startsWith('/fr/')
    ? { title: 'Mise à jour de sécurité UIX', text: 'Passez à UIX 10.0.0 ou une version ultérieure. Effectuez une sauvegarde et vérifiez les modifications de configuration nécessaires.', link: 'Notes de version et migration' }
    : { title: 'UIX-Sicherheitsupdate', text: 'Bitte auf UIX 10.0.0 oder neuer aktualisieren. Vorher sichern und die notwendigen Konfigurationsänderungen prüfen.', link: 'Versionshinweise und Migration' })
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
