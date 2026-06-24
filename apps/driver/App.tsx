import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './context/AuthContext';
import { TripProvider } from './context/TripContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <TripProvider>
          <RootNavigator />
          <StatusBar style="dark" />
        </TripProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
