import React from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { getKitchenById, getRecipeById } from '@/data/recipes';

type Props = NativeStackScreenProps<RootStackParamList, 'Order'>;

export default function OrderScreen({ route, navigation }: Props) {
  const { kitchenId } = route.params;
  const kitchen = getKitchenById(kitchenId);

  if (!kitchen) return null;

  const recipes = kitchen.recipeIds.map(getRecipeById).filter(Boolean);

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>⬅ Back</Text>
      </Pressable>

      <Text style={styles.title}>{kitchen.name}</Text>
      <Text style={styles.subtitle}>Who wants a treat today?</Text>

      <FlatList
        data={recipes}
        keyExtractor={(r) => r!.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.orderCard}
            onPress={() => navigation.navigate('Cooking', { recipeId: item!.id })}
          >
            <Text style={styles.customerEmoji}>🐻</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.customerName}>{item!.customerName} wants...</Text>
              <Text style={styles.recipeName}>{item!.name}</Text>
            </View>
            <Text style={styles.goEmoji}>👉</Text>
          </Pressable>
        )}
      />

      <Pressable
        style={styles.freeCookButton}
        onPress={() => navigation.navigate('FreeCook', { kitchenId })}
      >
        <Text style={styles.freeCookText}>🎨 Just Play &amp; Cook Anything</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', padding: 16 },
  backButton: { padding: 8 },
  backText: { fontSize: 16, color: '#5B3A29' },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', color: '#5B3A29' },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#7A5C46', marginBottom: 12 },
  list: { paddingBottom: 12 },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  customerEmoji: { fontSize: 40, marginRight: 12 },
  customerName: { fontSize: 14, color: '#7A5C46' },
  recipeName: { fontSize: 20, fontWeight: '700', color: '#5B3A29' },
  goEmoji: { fontSize: 24 },
  freeCookButton: {
    backgroundColor: '#A0D9B4',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  freeCookText: { fontSize: 18, fontWeight: '700', color: '#204631' },
});
