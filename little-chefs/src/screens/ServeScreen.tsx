import React, { useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { getRecipeById } from '@/data/recipes';
import { useGame } from '@/context/GameContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Serve'>;

// Per build spec §3/§9: the customer reaction is always delighted. careScore
// only changes the *size* of the celebration (more confetti, bigger smile),
// never whether the dish is "accepted" — there is no reject/fail outcome.

export default function ServeScreen({ route, navigation }: Props) {
  const { recipeId, careScore } = route.params;
  const recipe = getRecipeById(recipeId);
  const { completeDish } = useGame();

  useEffect(() => {
    completeDish({
      recipeId,
      completedAt: new Date().toISOString(),
      careScore,
    });
  }, [recipeId, careScore, completeDish]);

  if (!recipe) return null;

  const bigCelebration = careScore >= 70;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.emoji}>{bigCelebration ? '🎉🧁🎉' : '🧁'}</Text>
      <Text style={styles.title}>{recipe.customerName} loves it!</Text>
      <Text style={styles.subtitle}>You made a {recipe.name}!</Text>

      <View style={styles.stickerBadge}>
        <Text style={styles.stickerEmoji}>⭐</Text>
        <Text style={styles.stickerText}>New sticker unlocked!</Text>
      </View>

      <Pressable style={styles.primaryButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.primaryButtonText}>Back to Kitchen</Text>
      </Pressable>

      <Pressable style={styles.secondaryButton} onPress={() => navigation.navigate('RecipeBook')}>
        <Text style={styles.secondaryButtonText}>See My Recipe Book 📖</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', alignItems: 'center', justifyContent: 'center', padding: 24 },
  emoji: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: '#5B3A29', textAlign: 'center' },
  subtitle: { fontSize: 18, color: '#7A5C46', marginTop: 4, textAlign: 'center' },
  stickerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD9A0',
    borderRadius: 20,
    padding: 12,
    marginVertical: 24,
  },
  stickerEmoji: { fontSize: 24, marginRight: 8 },
  stickerText: { fontSize: 16, fontWeight: '700', color: '#5B3A29' },
  primaryButton: { backgroundColor: '#A0D9B4', borderRadius: 20, paddingVertical: 14, paddingHorizontal: 32 },
  primaryButtonText: { fontSize: 18, fontWeight: '700', color: '#204631' },
  secondaryButton: { marginTop: 12, padding: 8 },
  secondaryButtonText: { fontSize: 15, color: '#7A5C46', fontWeight: '600' },
});
