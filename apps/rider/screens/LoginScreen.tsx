import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, spacing, typography } from '@dominica-rideshare/shared';
import PrimaryButton from '../components/PrimaryButton';
import { useAuth } from '../context/AuthContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { requestOtp } = useAuth();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    await requestOtp(phone);
    setLoading(false);
    navigation.navigate('Otp', { phone });
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Text style={styles.brand}>Dominica Rides</Text>
      <Text style={styles.title}>What's your number?</Text>
      <Text style={styles.subtitle}>We'll text you a code to verify it's you.</Text>

      <TextInput
        style={styles.input}
        placeholder="+1 767 XXX XXXX"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        autoFocus
      />

      <PrimaryButton
        label="Continue"
        onPress={handleContinue}
        disabled={phone.trim().length < 7}
        loading={loading}
        style={styles.button}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, paddingTop: 100 },
  brand: { ...typography.label, color: colors.textMuted, marginBottom: spacing.xl },
  title: { ...typography.title, color: colors.textPrimary, marginBottom: spacing.sm },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.xl },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing.sm,
    fontSize: 18,
    marginBottom: spacing.xl,
  },
  button: { marginTop: spacing.md },
});
