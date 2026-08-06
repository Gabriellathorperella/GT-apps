import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { getRecipeById } from '@/data/recipes';
import ChopGame from '@/components/minigames/ChopGame';
import StirGame from '@/components/minigames/StirGame';
import PlateGame from '@/components/minigames/PlateGame';
import { MiniGameStep } from '@/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Cooking'>;

// This screen owns the step sequence for a recipe. Each mini-game step is
// generous by design (see build spec §4: "at least a 2-second forgiveness
// window", "wrong tap should never break the recipe"). We track a rough
// careScore purely for celebration flavor on the Serve screen — it never
// gates progress or blocks completion.

export default function CookingScreen({ route, navigation }: Props) {
  const { recipeId } = route.params;
  const recipe = getRecipeById(recipeId);
  const [stepIndex, setStepIndex] = useState(0);
  const [careScore, setCareScore] = useState(100);

  if (!recipe) return null;

  const step: MiniGameStep = recipe.steps[stepIndex];
  const isLastStep = stepIndex === recipe.steps.length - 1;

  const advance = () => {
    if (isLastStep) {
      navigation.replace('Serve', { recipeId: recipe.id, careScore });
    } else {
      setStepIndex((i) => i + 1);
    }
  };

  const renderMiniGame = () => {
    switch (step.type) {
      case 'chop':
        return (
          <ChopGame
            targetActions={step.targetActions}
            ingredientLabel="strawberry"
            onComplete={advance}
          />
        );
      case 'stir':
        return <StirGame targetActions={step.targetActions} onComplete={advance} />;
      case 'decorate':
        return (
          <PlateGame
            targetActions={step.targetActions}
            toppingEmojis={['🍫', '✨', '🍓', '🍬']}
            onComplete={advance}
          />
        );
      case 'heat':
        return <HeatGame onComplete={advance} />;
      default:
        // Fallback: auto-advance so an unimplemented mini-game type never
        // strands a child on a broken screen.
        return (
          <Pressable style={styles.fallbackButton} onPress={advance}>
            <Text style={styles.fallbackText}>Tap to continue!</Text>
          </Pressable>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressBar}>
        {recipe.steps.map((_, i) => (
          <View
            key={i}
            style={[styles.progressSegment, i <= stepIndex && styles.progressSegmentDone]}
          />
        ))}
      </View>

      <Text style={styles.recipeName}>{recipe.name}</Text>

      <View style={styles.gameArea}>{renderMiniGame()}</View>
    </SafeAreaView>
  );
}

// Simple heat/timing mini-game: a glowing "ready" window that's wide and
// forgiving (per spec, no punishing precision timing for this age group).
function HeatGame({ onComplete }: { onComplete: () => void }) {
  const [ready, setReady] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setReady(true), 900); // short warm-up
    return () => clearTimeout(timer);
  }, []);

  const handleTap = () => {
    // Tapping early just waits for ready rather than failing the child
    if (!ready) return;
    onComplete();
  };

  return (
    <View style={styles.heatContainer}>
      <Text style={styles.instruction}>Watch the oven glow, then tap to take it out!</Text>
      <Pressable onPress={handleTap}>
        <View style={[styles.oven, ready && styles.ovenReady]}>
          <Text style={styles.ovenEmoji}>{ready ? '🧁' : '🔥'}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', padding: 16 },
  progressBar: { flexDirection: 'row', marginTop: 8, marginBottom: 4 },
  progressSegment: { flex: 1, height: 8, backgroundColor: '#E0D8CC', marginHorizontal: 2, borderRadius: 4 },
  progressSegmentDone: { backgroundColor: '#A0D9B4' },
  recipeName: { fontSize: 24, fontWeight: '800', textAlign: 'center', color: '#5B3A29', marginVertical: 12 },
  gameArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fallbackButton: { padding: 24, backgroundColor: '#A0D9B4', borderRadius: 16 },
  fallbackText: { fontSize: 18, fontWeight: '700' },
  heatContainer: { alignItems: 'center', justifyContent: 'center' },
  instruction: { fontSize: 20, fontWeight: '700', color: '#5B3A29', marginBottom: 24, textAlign: 'center' },
  oven: {
    width: 180,
    height: 180,
    borderRadius: 24,
    backgroundColor: '#E0D8CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ovenReady: { backgroundColor: '#FFD9A0' },
  ovenEmoji: { fontSize: 72 },
});
