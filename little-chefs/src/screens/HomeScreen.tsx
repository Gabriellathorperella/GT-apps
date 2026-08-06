import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { allKitchens } from '@/data/recipes';
import { useGame } from '@/context/GameContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

// Big, simple tap targets. No text-only buttons — every button pairs an
// icon/illustration with short label text, since pre-readers (age 5-6)
// need to navigate by picture alone.

export default function HomeScreen({ navigation }: Props) {
  const { state } = useGame();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🧁 Little Chefs 🧁</Text>

      <FlatList
        data={allKitchens}
        keyExtractor={(k) => k.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => {
          const unlocked = state.unlockedKitchenIds.includes(item.id);
          return (
            <Pressable
              disabled={!unlocked}
              onPress={() => navigation.navigate('Order', { kitchenId: item.id })}
              style={[styles.kitchenCard, !unlocked && styles.locked]}
              accessibilityLabel={`${item.name}${unlocked ? '' : ', locked'}`}
            >
              <Text style={styles.kitchenEmoji}>{unlocked ? '🍰' : '🔒'}</Text>
              <Text style={styles.kitchenName}>{item.name}</Text>
            </Pressable>
          );
        }}
      />

      <View style={styles.bottomRow}>
        <Pressable style={styles.navButton} onPress={() => navigation.navigate('RecipeBook')}>
          <Text style={styles.navButtonEmoji}>📖</Text>
          <Text style={styles.navButtonLabel}>My Recipes</Text>
        </Pressable>

        <Pressable
          style={styles.navButton}
          onPress={() => navigation.navigate('ParentGate', { onSuccess: 'Settings' })}
        >
          <Text style={styles.navButtonEmoji}>⚙️</Text>
          <Text style={styles.navButtonLabel}>Parents</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', padding: 16 },
  title: { fontSize: 32, fontWeight: '800', textAlign: 'center', marginVertical: 12, color: '#5B3A29' },
  grid: { paddingBottom: 24 },
  kitchenCard: {
    flex: 1,
    margin: 8,
    minHeight: 140,
    borderRadius: 24,
    backgroundColor: '#FFD9A0',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  locked: { backgroundColor: '#E0D8CC' },
  kitchenEmoji: { fontSize: 48 },
  kitchenName: { fontSize: 18, fontWeight: '700', marginTop: 8, color: '#5B3A29' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12 },
  navButton: { alignItems: 'center', padding: 12 },
  navButtonEmoji: { fontSize: 36 },
  navButtonLabel: { fontSize: 16, fontWeight: '600', color: '#5B3A29', marginTop: 4 },
});
