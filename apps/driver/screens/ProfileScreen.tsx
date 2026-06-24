import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, spacing, typography } from '@dominica-rideshare/shared';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { driver, logout } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.avatar} />
      <Text style={styles.name}>{driver?.name ?? 'Driver'}</Text>
      <Text style={styles.phone}>{driver?.phone}</Text>
      <Text style={styles.vehicle}>
        {driver?.vehicle.make} {driver?.vehicle.model} · {driver?.vehicle.plate}
      </Text>
      <Text style={styles.verified}>{driver?.verified ? 'Verified driver' : 'Pending verification'}</Text>

      <TouchableOpacity style={styles.row} onPress={logout}>
        <Text style={[styles.rowText, styles.logout]}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, paddingTop: 80 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.surface, marginBottom: spacing.md, alignSelf: 'center' },
  name: { ...typography.heading, textAlign: 'center' },
  phone: { ...typography.body, color: colors.textSecondary, textAlign: 'center' },
  vehicle: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.xs },
  verified: { ...typography.label, color: colors.success, textAlign: 'center', marginTop: spacing.xs, marginBottom: spacing.xl },
  row: { paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  rowText: { ...typography.body, color: colors.textPrimary },
  logout: { color: colors.danger },
});
