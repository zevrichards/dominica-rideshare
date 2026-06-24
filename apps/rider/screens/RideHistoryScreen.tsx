import { FlatList, StyleSheet, Text, View } from 'react-native';
import { CURRENCY, colors, spacing, typography } from '@dominica-rideshare/shared';

// Placeholder history until rides are persisted via the backend.
const MOCK_HISTORY = [
  { id: '1', date: 'Jun 20', route: 'Roseau → Portsmouth', fare: 92.5 },
  { id: '2', date: 'Jun 14', route: 'Canefield → Roseau', fare: 22 },
  { id: '3', date: 'Jun 9', route: 'Roseau → Trafalgar Falls', fare: 35.75 },
];

export default function RideHistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your rides</Text>
      <FlatList
        data={MOCK_HISTORY}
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
  title: { ...typography.heading, marginBottom: spacing.md },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  route: { ...typography.body, color: colors.textPrimary },
  date: { ...typography.caption, color: colors.textMuted },
  fare: { ...typography.body, color: colors.textPrimary, fontWeight: '600' },
});
