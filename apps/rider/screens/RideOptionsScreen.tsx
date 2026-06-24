import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CURRENCY, VEHICLE_TIERS, colors, radius, spacing, typography, type PaymentMethod, type VehicleTier } from '@dominica-rideshare/shared';
import PrimaryButton from '../components/PrimaryButton';
import { useRide } from '../context/RideContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'RideOptions'>;

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: 'cash', label: 'Cash' },
  { value: 'paypal', label: 'PayPal' },
];

export default function RideOptionsScreen({ route, navigation }: Props) {
  const { pickup, dropoff } = route.params;
  const { estimateForTier, requestRide, distanceKm } = useRide();
  const [selectedTier, setSelectedTier] = useState<VehicleTier>(VEHICLE_TIERS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');

  const handleConfirm = () => {
    requestRide({ pickup, dropoff, tier: selectedTier, paymentMethod });
    navigation.navigate('FindingDriver');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a ride</Text>
      <Text style={styles.route}>{pickup} → {dropoff}</Text>
      <Text style={styles.distance}>{distanceKm.toFixed(1)} km</Text>

      <ScrollView style={styles.tierList}>
        {VEHICLE_TIERS.map((tier) => {
          const fare = estimateForTier(tier);
          const selected = tier.id === selectedTier.id;
          return (
            <TouchableOpacity
              key={tier.id}
              style={[styles.tierCard, selected && styles.tierCardSelected]}
              onPress={() => setSelectedTier(tier)}
            >
              <View style={styles.tierIcon} />
              <View style={styles.tierInfo}>
                <Text style={styles.tierLabel}>{tier.label}</Text>
                <Text style={styles.tierDescription}>{tier.description}</Text>
              </View>
              <Text style={styles.tierFare}>{fare.toFixed(2)} {CURRENCY}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={styles.sectionLabel}>Payment</Text>
      <View style={styles.paymentRow}>
        {PAYMENT_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.paymentOption, paymentMethod === opt.value && styles.paymentOptionSelected]}
            onPress={() => setPaymentMethod(opt.value)}
          >
            <Text style={paymentMethod === opt.value ? styles.paymentTextSelected : styles.paymentText}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <PrimaryButton label="Confirm ride" onPress={handleConfirm} style={styles.confirmButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md, paddingTop: 56 },
  title: { ...typography.heading, marginBottom: spacing.xs },
  route: { ...typography.body, color: colors.textSecondary },
  distance: { ...typography.caption, color: colors.textMuted, marginBottom: spacing.md },
  tierList: { flex: 1 },
  tierCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  tierCardSelected: { borderColor: colors.black, backgroundColor: colors.surface },
  tierIcon: { width: 44, height: 44, borderRadius: radius.sm, backgroundColor: colors.surface, marginRight: spacing.md },
  tierInfo: { flex: 1 },
  tierLabel: { fontSize: 16, fontWeight: '600', color: colors.textPrimary },
  tierDescription: { fontSize: 13, color: colors.textSecondary },
  tierFare: { fontSize: 16, fontWeight: '600', color: colors.textPrimary },
  sectionLabel: { ...typography.label, color: colors.textMuted, marginTop: spacing.sm, marginBottom: spacing.xs },
  paymentRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  paymentOption: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  paymentOptionSelected: { backgroundColor: colors.black, borderColor: colors.black },
  paymentText: { color: colors.textPrimary },
  paymentTextSelected: { color: colors.white },
  confirmButton: { marginBottom: spacing.sm },
});
