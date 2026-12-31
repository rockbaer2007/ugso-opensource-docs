import type { DefaultTheme } from 'vitepress/theme'

export function markEditorLifecycle(locale: 'de' | 'en' | 'fr', sidebar: Record<string, DefaultTheme.SidebarItem[]>) {
  const prefix = locale === 'de' ? '' : `/${locale}`
  const archive = { de: 'Archiv', en: 'archived', fr: 'archivé' }[locale]
  const current = { de: 'aktuell', en: 'current', fr: 'actuel' }[locale]
  function visit(items: DefaultTheme.SidebarItem[]) {
    for (const item of items) {
      if (item.text === 'Blocks for HA') item.text = `Blocks for HA (${archive})`
      if (item.text === 'Logic Studio') item.text = `HA Logic Studio Pro (${current})`
      if (item.items) visit(item.items)
    }
  }
  Object.values(sidebar).forEach(visit)
  const apps = sidebar[`${prefix}/projects-mqtt/`]?.[0]?.items
  const link = `${prefix}/projects/logic-studio/#ugso-logic-studio-archive`
  if (apps && !apps.some(item => item.link === link)) {
    const position = apps.findIndex(item => item.link === `${prefix}/projects/logic-studio/`)
    apps.splice(position < 0 ? apps.length : position + 1, 0, { text: `UGSo Logic Studio (${archive})`, link })
  }
}
