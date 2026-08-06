import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { getKitchenById } from '@/data/recipes';

type Props = NativeStackScreenProps<RootStackParamList, 'FreeCook'>;

// Toca Kitchen-style sandbox (build spec §1/§3): any ingredient can be
// "applied" to the dish in any combination, any number of times, with no
// win/lose state. This is the highest-replay-value, lowest-structure part
// of the app and intentionally has no scoring or completion logic.

export default function FreeCookScreen({ route, navigation }: Props) {
  const { kitchenId } = route.params;
  const kitchen = getKitchenById(kitchenId);
  const [addedIngredients, setAddedIngredients] = useState<string[]>([]);

  if (!kitchen) return null;

  const addIngredient = (ingredientKey: string) => {
    setAddedIngredients((prev) => [...prev, ingredientKey]);
    // TODO: trigger a silly/delightful reaction animation + sound here.
    // Every combination should feel like a fun outcome, never "wrong".
  };

  const clearDish = () => setAddedIngredients([]);

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>⬅ Back</Text>
      </Pressable>

      <Text style={styles.title}>Free Cook: {kitchen.name}</Text>
      <Text style={styles.subtitle}>Make anything you want — there's no wrong way!</Text>

      <View style={styles.dishArea}>
        <Text style={styles.plateEmoji}>🍽️</Text>
        <Text style={styles.addedCount}>{addedIngredients.length} ingredients added</Text>
      </View>

      <ScrollView horizontal contentContainerStyle={styles.ingredientTray}>
        {kitchen.freeCookIngredients.map((ingredientKey) => (
          <Pressable
            key={ingredientKey}
            style={styles.ingredientButton}
            onPress={() => addIngredient(ingredientKey)}
          >
            <Text style={styles.ingredientEmoji}>🍓</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable style={styles.clearButton} onPress={clearDish}>
        <Text style={styles.clearButtonText}>New Plate 🍽️</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', padding: 16 },
  backButton: { padding: 8 },
  backText: { fontSize: 16, color: '#5B3A29' },
  title: { fontSize: 24, fontWeight: '800', textAlign: 'center', color: '#5B3A29' },
  subtitle: { fontSize: 15, textAlign: 'center', color: '#7A5C46', marginBottom: 16 },
  dishArea: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  plateEmoji: { fontSize: 120 },
  addedCount: { fontSize: 16, color: '#7A5C46', marginTop: 8 },
  ingredientTray: { paddingVertical: 12 },
  ingredientButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFD9A0',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  ingredientEmoji: { fontSize: 30 },
  clearButton: {
    backgroundColor: '#A0D9B4',
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  clearButtonText: { fontSize: 16, fontWeight: '700', color: '#204631' },
});
