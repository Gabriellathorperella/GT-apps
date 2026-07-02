import { useState } from 'react'
import { HomeScreen } from './screens/HomeScreen'
import { LanguageSelectScreen } from './screens/LanguageSelectScreen'
import { WorldMapScreen } from './screens/WorldMapScreen'
import { LevelScreen } from './screens/LevelScreen'
import { RewardScreen } from './screens/RewardScreen'
import { ParentCornerScreen } from './screens/ParentCornerScreen'
import type { Screen } from './screens/types'

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })

  return (
    <div className="fixed inset-0 overflow-hidden">
      {screen.name === 'home' && <HomeScreen onNavigate={setScreen} />}
      {screen.name === 'languageSelect' && <LanguageSelectScreen onNavigate={setScreen} />}
      {screen.name === 'worldMap' && <WorldMapScreen onNavigate={setScreen} />}
      {screen.name === 'level' && (
        <LevelScreen worldId={screen.worldId} levelIndex={screen.levelIndex} onNavigate={setScreen} />
      )}
      {screen.name === 'reward' && (
        <RewardScreen
          worldId={screen.worldId}
          levelIndex={screen.levelIndex}
          stars={screen.stars}
          onNavigate={setScreen}
        />
      )}
      {screen.name === 'parent' && <ParentCornerScreen onNavigate={setScreen} />}
    </div>
  )
}

export default App
