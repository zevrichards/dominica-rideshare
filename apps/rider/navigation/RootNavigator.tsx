import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '@dominica-rideshare/shared';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import OtpScreen from '../screens/OtpScreen';
import HomeScreen from '../screens/HomeScreen';
import RideOptionsScreen from '../screens/RideOptionsScreen';
import FindingDriverScreen from '../screens/FindingDriverScreen';
import TrackingScreen from '../screens/TrackingScreen';
import RatingScreen from '../screens/RatingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import RideHistoryScreen from '../screens/RideHistoryScreen';

export type RootStackParamList = {
  Login: undefined;
  Otp: { phone: string };
  Home: undefined;
  RideOptions: { pickup: string; dropoff: string };
  FindingDriver: undefined;
  Tracking: undefined;
  Rating: undefined;
  Profile: undefined;
  RideHistory: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { rider } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerTintColor: colors.black,
          headerTitleStyle: { color: colors.black },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {!rider ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Otp" component={OtpScreen} options={{ title: '' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="RideOptions" component={RideOptionsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="FindingDriver" component={FindingDriverScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Tracking" component={TrackingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Rating" component={RatingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
            <Stack.Screen name="RideHistory" component={RideHistoryScreen} options={{ title: 'Ride history' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
