import { Stack, router } from "expo-router";

// Import the taskManager
import getLocationPermissions, { stopLocationPermissions } from "./tasks";

export default function RootLayout() {
  // Stop this being called multiple times
  getLocationPermissions();

  return (<Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false}} />
  </Stack>);
}
