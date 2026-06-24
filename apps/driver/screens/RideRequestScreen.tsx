import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CURRENCY, colors, radius, spacing, typography } from '@dominica-rideshare/shared';
import PrimaryButton from '../components/PrimaryButton';
import { useTrip } from '../context/TripContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'RideRequest'>;

const COUNTDOWN_SECONDS = 12;

export default function RideRequestScreen({ navigation }: Props) {
  const { trip, acceptTrip, declineTrip } = useTrip();
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) {
      handleDecline();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleAccept = () => {
    acceptTrip();
    navigation.replace('Trip');
  };

  const handleDecline = () => {
    declineTrip();
    navigation.replace('Home');
  };

  if (!trip) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.countdown}>{secondsLeft}s</Text>
      <Text style={styles.title}>New ride request</Text>

      <View style={styles.card}>
        <Text style={styles.riderName}>{trip.riderName}</Text>
        <View style={styles.divider} />
        <Text style={styles.cardLabel}>Pickup</Text>
        <Text style={styles.cardValue}>{trip.pickup}</Text>
        <Text style={styles.cardLabel}>Dropoff</Text>
        <Text style={styles.cardValue}>{trip.dropoff}</Text>
        <Text style={styles.cardLabel}>Fare ({trip.paymentMethod === 'cash' ? 'cash' : 'PayPal'})</Text>
        <Text style={styles.cardValue}>{trip.fareEstimateXCD.toFixed(2)} {CURRENCY}</Text>
      </View>

      <View style={styles.actionsRow}>
        <PrimaryButton label="Decline" variant="danger" onPress={handleDecline} style={styles.actionButton} />
        <PrimaryButton label="Accept" variant="success" onPress={handleAccept} style={styles.actionButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, paddingTop: 80 },
  countdown: { ...typography.title, textAlign: 'center', color: colors.danger, marginBottom: spacing.sm },
  title: { ...typography.heading, textAlign: 'center', marginBottom: spacing.lg },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md },
  riderName: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  cardLabel: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
  cardValue: { ...typography.body, color: colors.textPrimary },
  actionsRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xl },
  actionButton: { flex: 1 },
});
