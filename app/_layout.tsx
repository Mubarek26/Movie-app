import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import "../global.css";
import { StatusBar } from 'react-native';
export default function Layout() {
  return (
    <>
      <StatusBar hidden={true} />
      <Stack>

      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
        
        />

      <Stack.Screen
        name="movies/[id]"
        options={{ headerShown: false }}
      />
        </Stack>
        </>
    
  );
}
