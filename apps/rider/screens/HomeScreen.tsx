import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing, typography } from '@dominica-rideshare/shared';
import MapPlaceholder from '../components/MapPlaceholder';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const RECENT_PLACES = ['Roseau', 'Portsmouth', 'Douglas-Charles Airport (DOM)', 'Trafalgar Falls'];

export default function HomeScreen({ navigation }: Props) {
  const [pickup, setPickup] = useState('Current location');
  const [dropoff, setDropoff] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>Dominica Rides</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <View style={styles.avatar} />
        </TouchableOpacity>
      </View>

      <MapPlaceholder caption="Your location" />

      <View style={styles.searchCard}>
        <Text style={styles.searchTitle}>Where to?</Text>
        <View style={styles.inputRow}>
          <View style={styles.dot} />
          <TextInput style={styles.input} value={pickup} onChangeText={setPickup} placeholder="Pickup location" />
        </View>
        <View style={styles.divider} />
        <View style={styles.inputRow}>
          <View style={styles.square} />
          <TextInput
            style={styles.input}
            value={dropoff}
            onChangeText={setDropoff}
            placeholder="Where are you going?"
            autoFocus
          />
        </View>
      </View>

      <Text style={styles.sectionLabel}>Recent</Text>
      <ScrollView style={styles.recentList}>
        {RECENT_PLACES.map((place) => (
          <TouchableOpacity key={place} style={styles.recentItem} onPress={() => setDropoff(place)}>
            <Text style={styles.recentText}>{place}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={[styles.confirmButton, dropoff.trim().length === 0 && styles.confirmButtonDisabled]}
        disabled={dropoff.trim().length === 0}
        onPress={() => navigation.navigate('RideOptions', { pickup, dropoff })}
      >
        <Text style={styles.confirmButtonText}>Choose a ride</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md, paddingTop: 56 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  brand: { ...typography.heading, color: colors.textPrimary },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  searchCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  searchTitle: { ...typography.heading, marginBottom: spacing.sm },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.black },
  square: { width: 8, height: 8, backgroundColor: colors.black },
  input: { flex: 1, paddingVertical: spacing.sm, fontSize: 16 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs, marginLeft: 16 },
  sectionLabel: { ...typography.label, color: colors.textMuted, marginTop: spacing.lg, marginBottom: spacing.xs },
  recentList: { flex: 1 },
  recentItem: { paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  recentText: { ...typography.body, color: colors.textPrimary },
  confirmButton: {
    backgroundColor: colors.black,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  confirmButtonDisabled: { backgroundColor: colors.textMuted },
  confirmButtonText: { color: colors.white, fontSize: 16, fontWeight: '600' },
});
