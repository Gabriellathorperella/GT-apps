import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'ParentGate'>;

// A lightweight parent gate: a two-digit addition problem. This is a common,
// FTC/COPPA-friendly pattern (not a login, not data collection) that a
// 5-10 year old typically can't solve quickly, keeping settings/parent
// areas out of reach without adult involvement.

function generateProblem() {
  const a = Math.floor(Math.random() * 40) + 10; // 10-49
  const b = Math.floor(Math.random() * 40) + 10; // 10-49
  return { a, b, answer: a + b };
}

export default function ParentGateScreen({ route, navigation }: Props) {
  const { onSuccess } = route.params;
  const problem = useMemo(generateProblem, []);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = () => {
    if (parseInt(input, 10) === problem.answer) {
      navigation.replace(onSuccess as any);
    } else {
      setError(true);
      setInput('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Parents Only</Text>
      <Text style={styles.subtitle}>Please solve this to continue:</Text>

      <Text style={styles.problem}>
        {problem.a} + {problem.b} = ?
      </Text>

      <TextInput
        style={styles.input}
        value={input}
        onChangeText={(text) => {
          setInput(text.replace(/[^0-9]/g, ''));
          setError(false);
        }}
        keyboardType="number-pad"
        placeholder="Answer"
        maxLength={4}
      />

      {error && <Text style={styles.errorText}>Not quite — try again.</Text>}

      <Pressable style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Continue</Text>
      </Pressable>

      <Pressable style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelText}>Cancel</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF6E5', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: '#5B3A29' },
  subtitle: { fontSize: 15, color: '#7A5C46', marginTop: 8, marginBottom: 20 },
  problem: { fontSize: 32, fontWeight: '700', color: '#5B3A29', marginBottom: 20 },
  input: {
    borderWidth: 2,
    borderColor: '#E0D8CC',
    borderRadius: 12,
    padding: 12,
    width: 140,
    fontSize: 20,
    textAlign: 'center',
    backgroundColor: '#FFFFFF',
  },
  errorText: { color: '#C0392B', marginTop: 8 },
  submitButton: {
    backgroundColor: '#A0D9B4',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 20,
  },
  submitText: { fontSize: 16, fontWeight: '700', color: '#204631' },
  cancelButton: { marginTop: 12, padding: 8 },
  cancelText: { fontSize: 14, color: '#7A5C46' },
});
