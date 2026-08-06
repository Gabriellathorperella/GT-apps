import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';

interface Props {
  targetActions: number; // number of toppings to place
  toppingEmojis: string[]; // e.g. ['🍫', '✨', '🍓']
  onComplete: () => void;
}

// Design intent: this is intentionally the most "free play" mini-game in
// the sequence. There is no correct topping placement — dropping anywhere
// on the plate counts as success. This mirrors Toca Kitchen's philosophy
// of creative freedom even inside a guided recipe.

function Topping({ emoji, onDropped }: { emoji: string; onDropped: () => void }) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const [placed, setPlaced] = useState(false);

  const pan = Gesture.Pan()
    .enabled(!placed)
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY;
    })
    .onEnd(() => {
      runOnJS(setPlaced)(true);
      runOnJS(onDropped)();
    });

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
    opacity: placed ? 0.9 : 1,
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.topping, style]}>
        <Text style={styles.toppingEmoji}>{emoji}</Text>
      </Animated.View>
    </GestureDetector>
  );
}

export default function PlateGame({ targetActions, toppingEmojis, onComplete }: Props) {
  const [placedCount, setPlacedCount] = useState(0);

  const handleDropped = () => {
    setPlacedCount((prev) => {
      const next = prev + 1;
      if (next >= targetActions) {
        setTimeout(onComplete, 500);
      }
      return next;
    });
  };

  const toppings = toppingEmojis.slice(0, targetActions);

  return (
    <View style={styles.container}>
      <Text style={styles.instruction}>Drag toppings anywhere you like!</Text>

      <View style={styles.plate}>
        <Text style={styles.plateEmoji}>🧁</Text>
      </View>

      <View style={styles.toppingTray}>
        {toppings.map((emoji, i) => (
          <Topping key={i} emoji={emoji} onDropped={handleDropped} />
        ))}
      </View>

      <Text style={styles.progressText}>
        {placedCount} / {targetActions} toppings added
      </Text>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 24, width: '100%' },
  instruction: { fontSize: 20, fontWeight: '700', color: '#5B3A29', marginBottom: 16, textAlign: 'center' },
  plate: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#F0E4D0',
  },
  plateEmoji: { fontSize: 90 },
  toppingTray: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    width: width * 0.8,
    flexWrap: 'wrap',
  },
  topping: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFD9A0',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 8,
  },
  toppingEmoji: { fontSize: 28 },
  progressText: { marginTop: 16, fontSize: 16, color: '#7A5C46', fontWeight: '600' },
});
