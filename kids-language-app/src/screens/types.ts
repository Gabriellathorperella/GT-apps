export type Screen =
  | { name: 'home' }
  | { name: 'languageSelect' }
  | { name: 'worldMap' }
  | { name: 'level'; worldId: string; levelIndex: number }
  | { name: 'reward'; worldId: string; levelIndex: number; stars: number }
  | { name: 'parent' }

export type Navigate = (screen: Screen) => void
