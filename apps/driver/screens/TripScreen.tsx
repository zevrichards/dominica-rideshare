import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CURRENCY, colors, radius, spacing, typography } from '@dominica-rideshare/shared';
import MapPlaceholder from '../components/MapPlaceholder';
import PrimaryButton from '../components/PrimaryButton';
import { useTrip } from '../context/TripContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Trip'>;

export default function TripScreen({ navigation }: Props) {
  const { trip, stage, advanceTrip, completeTrip, setOnline } = useTrip();

  useEffect(() => {
    if (stage === 'completed') {
      navigation.replace('Home');
      setOnline(false);
      setOnline(true);
    }
  }, [stage, navigation, setOnline]);

  if (!trip) return null;

  const isToPickup = stage === 'to_pickup';

  return (
    <View style={styles.container}>
      <MapPlaceholder caption={isToPickup ? 'Navigating to pickup' : 'Navigating to dropoff'} height={320} />

      <Text style={styles.statusText}>{isToPickup ? `Heading to pick up ${trip.riderName}` : 'Trip in progress'}</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>{isToPickup ? 'Pickup' : 'Dropoff'}</Text>
        <Text style={styles.cardValue}>{isToPickup ? trip.pickup : trip.dropoff}</Text>
        <Text style={styles.cardLabel}>Fare</Text>
        <Text style={styles.cardValue}>{trip.fareEstimateXCD.toFixed(2)} {CURRENCY} · {trip.paymentMethod === 'cash' ? 'Cash' : 'PayPal'}</Text>
      </View>

      <PrimaryButton
        label={isToPickup ? 'Arrived — start trip' : 'Complete trip'}
        onPress={isToPickup ? advanceTrip : completeTrip}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md, paddingTop: 56 },
  statusText: { ...typography.heading, marginTop: spacing.md, marginBottom: spacing.md, textAlign: 'center' },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.lg },
  cardLabel: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
  cardValue: { ...typography.body, color: colors.textPrimary },
  button: { marginTop: 'auto', marginBottom: spacing.md },
});
