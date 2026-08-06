import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '@/screens/HomeScreen';
import OrderScreen from '@/screens/OrderScreen';
import CookingScreen from '@/screens/CookingScreen';
import ServeScreen from '@/screens/ServeScreen';
import FreeCookScreen from '@/screens/FreeCookScreen';
import RecipeBookScreen from '@/screens/RecipeBookScreen';
import ParentGateScreen from '@/screens/ParentGateScreen';
import SettingsScreen from '@/screens/SettingsScreen';

export type RootStackParamList = {
  Home: undefined;
  Order: { kitchenId: string };
  Cooking: { recipeId: string };
  Serve: { recipeId: string; careScore: number };
  FreeCook: { kitchenId: string };
  RecipeBook: undefined;
  ParentGate: { onSuccess: keyof RootStackParamList };
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, // custom, oversized kid-friendly headers live inside each screen
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Order" component={OrderScreen} />
        <Stack.Screen name="Cooking" component={CookingScreen} />
        <Stack.Screen name="Serve" component={ServeScreen} />
        <Stack.Screen name="FreeCook" component={FreeCookScreen} />
        <Stack.Screen name="RecipeBook" component={RecipeBookScreen} />
        <Stack.Screen name="ParentGate" component={ParentGateScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
