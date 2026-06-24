import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '@dominica-rideshare/shared';

type Props = {
  caption?: string;
  height?: number;
};

// Stand-in for react-native-maps until a Google Maps API key is configured.
// Swap this component's contents for a MapView once GOOGLE_MAPS_API_KEY is set.
export default function MapPlaceholder({ caption = 'Map', height = 280 }: Props) {
  return (
    <View style={[styles.container, { height }]}>
      <View style={styles.pin} />
      <Text style={styles.text}>{caption}</Text>
      <Text style={styles.subtext}>Map view requires a Google Maps API key</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pin: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.black,
    marginBottom: 8,
  },
  text: { color: colors.textSecondary, fontWeight: '600' },
  subtext: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
});
