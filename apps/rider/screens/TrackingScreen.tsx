import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CURRENCY, colors, radius, spacing, typography } from '@dominica-rideshare/shared';
import MapPlaceholder from '../components/MapPlaceholder';
import PrimaryButton from '../components/PrimaryButton';
import { useRide } from '../context/RideContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Tracking'>;

const STATUS_LABEL: Record<string, string> = {
  matched: 'Driver is on the way',
  en_route: 'Driver arriving shortly',
  in_progress: 'On your way to your destination',
};

export default function TrackingScreen({ navigation }: Props) {
  const { ride, advanceStatus } = useRide();

  useEffect(() => {
    if (!ride || ride.status === 'completed') return;
    const timer = setTimeout(() => {
      advanceStatus();
    }, 3000);
    return () => clearTimeout(timer);
  }, [ride?.status, advanceStatus]);

  useEffect(() => {
    if (ride?.status === 'completed') {
      navigation.replace('Rating');
    }
  }, [ride?.status, navigation]);

  if (!ride) return null;

  return (
    <View style={styles.container}>
      <MapPlaceholder caption="Tracking your driver" height={320} />

      <Text style={styles.statusText}>{STATUS_LABEL[ride.status] ?? 'Ride in progress'}</Text>

      <View style={styles.driverCard}>
        <View style={styles.driverAvatar} />
        <View style={styles.driverInfo}>
          <Text style={styles.driverName}>{ride.driverName ?? 'Driver'}</Text>
          <Text style={styles.driverVehicle}>{ride.driverVehicle}</Text>
        </View>
        {ride.driverEtaMin != null && <Text style={styles.eta}>{ride.driverEtaMin} min</Text>}
      </View>

      <View style={styles.tripCard}>
        <Text style={styles.tripLabel}>Trip</Text>
        <Text style={styles.tripRoute}>{ride.pickup} → {ride.dropoff}</Text>
        <Text style={styles.tripFare}>{ride.fareEstimateXCD.toFixed(2)} {CURRENCY} · {ride.paymentMethod === 'cash' ? 'Cash' : 'PayPal'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md, paddingTop: 56 },
  statusText: { ...typography.heading, marginTop: spacing.md, marginBottom: spacing.md, textAlign: 'center' },
  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  driverAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.border, marginRight: spacing.md },
  driverInfo: { flex: 1 },
  driverName: { fontSize: 16, fontWeight: '600', color: colors.textPrimary },
  driverVehicle: { fontSize: 13, color: colors.textSecondary },
  eta: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  tripCard: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.md },
  tripLabel: { ...typography.caption, color: colors.textMuted },
  tripRoute: { ...typography.body, color: colors.textPrimary, marginTop: spacing.xs },
  tripFare: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xs },
});
