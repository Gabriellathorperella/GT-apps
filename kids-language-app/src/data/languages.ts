export interface Language {
  id: string
  name: string
  flag: string
  ttsLang: string
}

export const LANGUAGES: Language[] = [
  { id: 'es', name: 'Spanish', flag: '🇪🇸', ttsLang: 'es-ES' },
  { id: 'fr', name: 'French', flag: '🇫🇷', ttsLang: 'fr-FR' },
]

export function getLanguage(id: string): Language {
  const lang = LANGUAGES.find((l) => l.id === id)
  if (!lang) throw new Error(`Unknown language: ${id}`)
  return lang
}
