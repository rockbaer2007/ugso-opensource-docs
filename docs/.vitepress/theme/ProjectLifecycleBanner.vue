<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const project = computed(() => route.path.match(/^\/(?:(en|fr)\/)?projects\/(blocks-for-ha|logic-studio)(?:\/|$)/))
const copy = computed(() => {
  if (!project.value) return undefined
  const lang = project.value[1] || 'de'
  const blocks = project.value[2] === 'blocks-for-ha'
  return ({
    de: blocks
      ? { title: 'Blocks for HA – Archiv / deprecated', text: 'Keine Weiterentwicklung. Statuspaket 0.1.67, Editor 0.1.66. Diese Anleitung bleibt als Archiv erhalten; frühere Versionshinweise sind historisch. Bestehende Projekte, Einstellungen und Exporte bleiben nutzbar.' }
      : { title: 'HA Logic Studio Pro bleibt aktuell', text: 'Archiviert ist nur das ursprüngliche UGSo Logic Studio: Statuspaket 0.1.13, Editor 0.1.12. Pro wird weiterhin als aktuelles Projekt geführt. Die archivierten Anleitungen und bestehenden Projekte bleiben erhalten.' },
    en: blocks
      ? { title: 'Blocks for HA – archived / deprecated', text: 'No further development. Status package 0.1.67, editor 0.1.66. This guide remains as an archive; earlier version notices are historical. Existing projects, settings and exports remain usable.' }
      : { title: 'HA Logic Studio Pro remains current', text: 'Only the original UGSo Logic Studio is archived: status package 0.1.13, editor 0.1.12. Pro remains the current project. Archived instructions and existing projects are preserved.' },
    fr: blocks
      ? { title: 'Blocks for HA – archivé / deprecated', text: 'Développement arrêté. Paquet de statut 0.1.67, éditeur 0.1.66. Ce guide reste une archive ; les anciennes mentions de version sont historiques. Les projets, réglages et exports existants restent utilisables.' }
      : { title: 'HA Logic Studio Pro reste actuel', text: 'Seul UGSo Logic Studio original est archivé : paquet de statut 0.1.13, éditeur 0.1.12. Pro reste le projet actuel. Les instructions archivées et les projets existants sont conservés.' }
  } as Record<string, { title: string; text: string }>)[lang]
})
</script>

<template>
  <aside v-if="copy" class="project-lifecycle-banner" role="note" :aria-label="copy.title" :data-project="project?.[2]" :data-status="project?.[2] === 'blocks-for-ha' ? 'archived' : 'pro-current-legacy-archived'">
    <strong>{{ copy.title }}</strong>
    <span>{{ copy.text }}</span>
  </aside>
</template>

<style scoped>
.project-lifecycle-banner { display: flex; flex-direction: column; gap: .45rem; margin: 0 0 1.4rem; padding: 1rem 1.15rem; border: 1px solid var(--vp-c-divider); border-left: 4px solid var(--vp-c-brand-1); border-radius: 8px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); font-size: .9rem; line-height: 1.6; overflow-wrap: anywhere; }
</style>
