import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@dominica-rideshare/shared';
import PrimaryButton from '../components/PrimaryButton';
import { useRide } from '../context/RideContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'FindingDriver'>;

export default function FindingDriverScreen({ navigation }: Props) {
  const { ride, advanceStatus, cancelRide } = useRide();

  useEffect(() => {
    // Simulated matching delay until live driver matching is wired up.
    const timer = setTimeout(() => {
      advanceStatus();
      navigation.replace('Tracking');
    }, 2500);
    return () => clearTimeout(timer);
  }, [advanceStatus, navigation]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.black} style={styles.spinner} />
      <Text style={styles.title}>Finding your driver…</Text>
      <Text style={styles.subtitle}>{ride?.pickup} → {ride?.dropoff}</Text>

      <PrimaryButton
        label="Cancel"
        variant="danger"
        onPress={() => {
          cancelRide();
          navigation.popToTop();
        }}
        style={styles.cancelButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  spinner: { marginBottom: spacing.lg },
  title: { ...typography.heading, marginBottom: spacing.xs },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.xxl },
  cancelButton: { width: '100%', position: 'absolute', bottom: spacing.xl },
});
