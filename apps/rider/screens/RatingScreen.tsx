import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CURRENCY, colors, spacing, typography } from '@dominica-rideshare/shared';
import PrimaryButton from '../components/PrimaryButton';
import { useRide } from '../context/RideContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Rating'>;

export default function RatingScreen({ navigation }: Props) {
  const { ride, clearRide } = useRide();
  const [stars, setStars] = useState(5);

  const handleDone = () => {
    clearRide();
    navigation.popToTop();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trip complete</Text>
      <Text style={styles.fare}>{ride?.fareEstimateXCD.toFixed(2)} {CURRENCY}</Text>

      <Text style={styles.rateLabel}>How was your ride with {ride?.driverName ?? 'your driver'}?</Text>
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((n) => (
          <TouchableOpacity key={n} onPress={() => setStars(n)}>
            <Text style={[styles.star, n <= stars && styles.starFilled]}>★</Text>
          </TouchableOpacity>
        ))}
      </View>

      <PrimaryButton label="Done" onPress={handleDone} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, paddingTop: 100, alignItems: 'center' },
  title: { ...typography.title, marginBottom: spacing.sm },
  fare: { ...typography.heading, color: colors.textSecondary, marginBottom: spacing.xxl },
  rateLabel: { ...typography.body, color: colors.textPrimary, marginBottom: spacing.md, textAlign: 'center' },
  starsRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xxl },
  star: { fontSize: 36, color: colors.border },
  starFilled: { color: colors.warning },
  button: { width: '100%' },
});
