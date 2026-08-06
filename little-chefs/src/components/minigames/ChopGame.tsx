import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

interface Props {
  targetActions: number;
  ingredientLabel: string; // e.g. "🍓 Strawberry" - emoji placeholder for real art
  onComplete: () => void;
}

// Design intent (per build spec §4): every tap counts, there is no way to
// "miss" or fail a chop — this keeps 5-year-olds in a state of continuous
// success. The only feedback is positive: a bounce + crunch sound + a
// growing pile of chopped pieces.

export default function ChopGame({ targetActions, ingredientLabel, onComplete }: Props) {
  const [chops, setChops] = useState(0);
  const bounce = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bounce.value }],
  }));

  const handleChop = () => {
    if (chops >= targetActions) return;

    bounce.value = withSequence(withTiming(0.85, { duration: 60 }), withTiming(1, { duration: 120 }));

    const next = chops + 1;
    setChops(next);

    // TODO: play chop SFX here, e.g. playSound('sfx_chop')

    if (next >= targetActions) {
      // Small delay so the last bounce animation is visible before advancing
      setTimeout(onComplete, 400);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.instruction}>Tap to chop the {ingredientLabel}!</Text>

      <Pressable onPress={handleChop} accessibilityLabel={`Chop ${ingredientLabel}`}>
        <Animated.View style={[styles.ingredient, animatedStyle]}>
          <Text style={styles.emoji}>🔪</Text>
        </Animated.View>
      </Pressable>

      <View style={styles.progressRow}>
        {Array.from({ length: targetActions }).map((_, i) => (
          <View key={i} style={[styles.progressDot, i < chops && styles.progressDotFilled]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  instruction: { fontSize: 20, fontWeight: '700', color: '#5B3A29', marginBottom: 24, textAlign: 'center' },
  ingredient: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#FFD9A0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 64 },
  progressRow: { flexDirection: 'row', marginTop: 24 },
  progressDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#E0D8CC',
    marginHorizontal: 4,
  },
  progressDotFilled: { backgroundColor: '#A0D9B4' },
});
