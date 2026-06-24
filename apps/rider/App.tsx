import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './context/AuthContext';
import { RideProvider } from './context/RideContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RideProvider>
          <RootNavigator />
          <StatusBar style="dark" />
        </RideProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
