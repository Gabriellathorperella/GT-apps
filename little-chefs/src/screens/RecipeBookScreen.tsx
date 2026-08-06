import React from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { useGame } from '@/context/GameContext';
import { getRecipeById } from '@/data/recipes';

type Props = NativeStackScreenProps<RootStackParamList, 'RecipeBook'>;

export default function RecipeBookScreen({ navigation }: Props) {
  const { state } = useGame();

  // De-duplicate so repeated cooks of the same recipe show once with a count
  const grouped = state.completedDishes.reduce<Record<string, number>>((acc, dish) => {
    acc[dish.recipeId] = (acc[dish.recipeId] ?? 0) + 1;
    return acc;
  }, {});

  const entries = Object.entries(grouped);

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>⬅ Back</Text>
      </Pressable>

      <Text style={styles.title}>📖 My Recipe Book</Text>

      {entries.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🧁</Text>
          <Text style={styles.emptyText}>Cook your first recipe to start your collection!</Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={([recipeId]) => recipeId}
          numColumns={2}
          renderItem={({ item: [recipeId, count] }) => {
            const recipe = getRecipeById(recipeId);
            if (!recipe) return null;
            return (
              <View style={styles.card}>
                <Text style={styles.cardEmoji}>⭐</Text>
                <Text style={styles.cardName}>{recipe.name}</Text>
                <Text style={styles.cardCount}>Made {count}x</Text>
              </View>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', padding: 16 },
  backButton: { padding: 8 },
  backText: { fontSize: 16, color: '#5B3A29' },
  title: { fontSize: 26, fontWeight: '800', textAlign: 'center', color: '#5B3A29', marginBottom: 16 },
  emptyState: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  emptyEmoji: { fontSize: 64, marginBottom: 12 },
  emptyText: { fontSize: 16, color: '#7A5C46', textAlign: 'center', paddingHorizontal: 32 },
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardEmoji: { fontSize: 32 },
  cardName: { fontSize: 16, fontWeight: '700', color: '#5B3A29', marginTop: 4, textAlign: 'center' },
  cardCount: { fontSize: 13, color: '#7A5C46', marginTop: 2 },
});
