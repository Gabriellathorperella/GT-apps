import React from 'react';
import { View, Text, Switch, Pressable, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { useGame } from '@/context/GameContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

// Reachable only via ParentGateScreen. Per build spec §8: no data leaves
// the device, no accounts, no ads/IAP toggles to hide here because none
// exist in this app.

export default function SettingsScreen({ navigation }: Props) {
  const { state, updateParentSettings, resetProgress } = useGame();
  const { voiceOverEnabled, musicEnabled, sessionReminderMinutes } = state.parentSettings;

  const confirmReset = () => {
    Alert.alert(
      'Reset all progress?',
      'This will erase every completed recipe and sticker. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetProgress },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => navigation.navigate('Home')} style={styles.backButton}>
        <Text style={styles.backText}>⬅ Back to App</Text>
      </Pressable>

      <Text style={styles.title}>Parent Settings</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Voice-over narration</Text>
        <Switch
          value={voiceOverEnabled}
          onValueChange={(v) => updateParentSettings({ voiceOverEnabled: v })}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Background music</Text>
        <Switch value={musicEnabled} onValueChange={(v) => updateParentSettings({ musicEnabled: v })} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Gentle break reminder</Text>
        <Switch
          value={sessionReminderMinutes !== null}
          onValueChange={(v) => updateParentSettings({ sessionReminderMinutes: v ? 20 : null })}
        />
      </View>
      <Text style={styles.helperText}>
        {sessionReminderMinutes
          ? `A friendly on-screen nudge appears every ${sessionReminderMinutes} minutes. It never locks the app.`
          : 'No break reminders.'}
      </Text>

      <View style={styles.privacyBox}>
        <Text style={styles.privacyTitle}>Privacy</Text>
        <Text style={styles.privacyText}>
          Little Chefs collects no personal data, shows no ads, and has no in-app purchases. All
          progress is stored only on this device.
        </Text>
      </View>

      <Pressable style={styles.resetButton} onPress={confirmReset}>
        <Text style={styles.resetText}>Reset All Progress</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', padding: 20 },
  backButton: { padding: 8 },
  backText: { fontSize: 16, color: '#5B3A29' },
  title: { fontSize: 24, fontWeight: '800', color: '#5B3A29', marginVertical: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0D8CC',
  },
  label: { fontSize: 16, color: '#5B3A29' },
  helperText: { fontSize: 13, color: '#7A5C46', marginTop: 4, marginBottom: 8 },
  privacyBox: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginTop: 24 },
  privacyTitle: { fontSize: 16, fontWeight: '700', color: '#5B3A29', marginBottom: 6 },
  privacyText: { fontSize: 14, color: '#7A5C46', lineHeight: 20 },
  resetButton: {
    marginTop: 32,
    backgroundColor: '#F5CFC5',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  resetText: { color: '#8A3B2C', fontWeight: '700', fontSize: 15 },
});
