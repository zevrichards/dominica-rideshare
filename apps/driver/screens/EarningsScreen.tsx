import { FlatList, StyleSheet, Text, View } from 'react-native';
import { CURRENCY, colors, radius, spacing, typography } from '@dominica-rideshare/shared';

// Placeholder earnings until trips are persisted via the backend.
const MOCK_TRIPS = [
  { id: '1', date: 'Jun 24', route: 'Portsmouth → Roseau', fare: 58 },
  { id: '2', date: 'Jun 24', route: 'Roseau → Canefield', fare: 22 },
  { id: '3', date: 'Jun 23', route: 'Roseau → Trafalgar Falls', fare: 35.75 },
];

const totalToday = MOCK_TRIPS.filter((t) => t.date === 'Jun 24').reduce((sum, t) => sum + t.fare, 0);

export default function EarningsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Today</Text>
        <Text style={styles.summaryValue}>{totalToday.toFixed(2)} {CURRENCY}</Text>
      </View>

      <Text style={styles.sectionTitle}>Recent trips</Text>
      <FlatList
        data={MOCK_TRIPS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.route}>{item.route}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
            <Text style={styles.fare}>{item.fare.toFixed(2)} {CURRENCY}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, paddingTop: 80 },
  summaryCard: { backgroundColor: colors.black, borderRadius: radius.md, padding: spacing.lg, marginBottom: spacing.lg },
  summaryLabel: { color: colors.white, opacity: 0.7, ...typography.label },
  summaryValue: { color: colors.white, fontSize: 32, fontWeight: '700', marginTop: spacing.xs },
  sectionTitle: { ...typography.heading, marginBottom: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  route: { ...typography.body, color: colors.textPrimary },
  date: { ...typography.caption, color: colors.textMuted },
  fare: { ...typography.body, color: colors.textPrimary, fontWeight: '600' },
});
