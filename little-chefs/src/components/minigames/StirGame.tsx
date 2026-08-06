import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, runOnJS } from 'react-native-reanimated';

interface Props {
  targetActions: number; // number of full circular drags needed
  onComplete: () => void;
}

// Design intent: we don't require a geometrically perfect circle (too hard
// for small motor skills). We simply track cumulative drag distance and
// award a "stir" every time the child crosses a distance threshold, so any
// wiggly, imprecise circular motion still counts.

const DISTANCE_PER_STIR = 350; // px of cumulative movement per "stir" credit

// NOTE: for production, replace the plain refs below with Reanimated
// shared values (useSharedValue) so the accumulator is safely readable/
// writable from the UI-thread worklet in .onUpdate. Plain refs are used
// here to keep the scaffold readable; swap before shipping.

export default function StirGame({ targetActions, onComplete }: Props) {
  const [stirs, setStirs] = useState(0);
  const distanceAccumulator = useRef(0);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const spoonRotation = useSharedValue(0);

  const registerStir = () => {
    setStirs((prev) => {
      const next = Math.min(prev + 1, targetActions);
      if (next >= targetActions) {
        setTimeout(onComplete, 400);
      }
      return next;
    });
  };

  const pan = Gesture.Pan()
    .onBegin((e) => {
      lastPoint.current = { x: e.x, y: e.y };
    })
    .onUpdate((e) => {
      if (stirs >= targetActions) return;
      if (lastPoint.current) {
        const dx = e.x - lastPoint.current.x;
        const dy = e.y - lastPoint.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        distanceAccumulator.current += dist;
        spoonRotation.value = withTiming((spoonRotation.value + dist) % 360, { duration: 80 });

        if (distanceAccumulator.current >= DISTANCE_PER_STIR) {
          distanceAccumulator.current = 0;
          runOnJS(registerStir)();
        }
      }
      lastPoint.current = { x: e.x, y: e.y };
    })
    .onFinalize(() => {
      lastPoint.current = null;
    });

  const spoonStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spoonRotation.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.instruction}>Drag your finger around the bowl to stir!</Text>

      <GestureDetector gesture={pan}>
        <View style={styles.bowl}>
          <Animated.Text style={[styles.spoon, spoonStyle]}>🥄</Animated.Text>
          <Text style={styles.bowlEmoji}>🥣</Text>
        </View>
      </GestureDetector>

      <View style={styles.progressRow}>
        {Array.from({ length: targetActions }).map((_, i) => (
          <View key={i} style={[styles.progressDot, i < stirs && styles.progressDotFilled]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  instruction: { fontSize: 20, fontWeight: '700', color: '#5B3A29', marginBottom: 24, textAlign: 'center' },
  bowl: { width: 220, height: 220, alignItems: 'center', justifyContent: 'center' },
  bowlEmoji: { fontSize: 140, position: 'absolute' },
  spoon: { fontSize: 48, position: 'absolute' },
  progressRow: { flexDirection: 'row', marginTop: 24, flexWrap: 'wrap', justifyContent: 'center' },
  progressDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#E0D8CC',
    margin: 4,
  },
  progressDotFilled: { backgroundColor: '#A0D9B4' },
});
