import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, spacing, typography } from '@dominica-rideshare/shared';
import { useAuth } from '../context/AuthContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export default function ProfileScreen({ navigation }: Props) {
  const { rider, logout } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.avatar} />
      <Text style={styles.name}>{rider?.name ?? 'Rider'}</Text>
      <Text style={styles.phone}>{rider?.phone}</Text>

      <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('RideHistory')}>
        <Text style={styles.rowText}>Ride history</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.row}>
        <Text style={styles.rowText}>Payment methods</Text>
      </TouchableOpacity>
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
  phone: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.xl },
  row: { paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  rowText: { ...typography.body, color: colors.textPrimary },
  logout: { color: colors.danger },
});
