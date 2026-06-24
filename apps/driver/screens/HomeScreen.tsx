import { useEffect } from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing, typography } from '@dominica-rideshare/shared';
import MapPlaceholder from '../components/MapPlaceholder';
import { useTrip } from '../context/TripContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { isOnline, setOnline, simulateIncomingRequest, stage } = useTrip();

  useEffect(() => {
    if (!isOnline) return;
    // Simulated dispatch delay until live matching is wired up.
    const timer = setTimeout(simulateIncomingRequest, 4000);
    return () => clearTimeout(timer);
  }, [isOnline, simulateIncomingRequest]);

  useEffect(() => {
    if (stage === 'requested') navigation.navigate('RideRequest');
  }, [stage, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <View style={styles.avatar} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Earnings')}>
          <Text style={styles.earningsLink}>Earnings</Text>
        </TouchableOpacity>
      </View>

      <MapPlaceholder caption={isOnline ? 'Searching nearby for ride requests' : 'You are offline'} height={420} />

      <View style={styles.toggleBar}>
        <View>
          <Text style={styles.toggleTitle}>{isOnline ? "You're online" : "You're offline"}</Text>
          <Text style={styles.toggleSubtitle}>
            {isOnline ? 'Waiting for ride requests…' : 'Go online to start receiving requests'}
          </Text>
        </View>
        <Switch
          value={isOnline}
          onValueChange={setOnline}
          trackColor={{ false: colors.border, true: colors.success }}
          thumbColor={colors.white}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md, paddingTop: 56 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  earningsLink: { ...typography.label, color: colors.textPrimary },
  toggleBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  toggleTitle: { fontSize: 16, fontWeight: '600', color: colors.textPrimary },
  toggleSubtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
});
