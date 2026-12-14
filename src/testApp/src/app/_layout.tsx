import { Stack } from "expo-router";

// Import the taskManager
import { useEffect } from "react";
import getLocationPermissions from "./tasks";

const isAuthenticated = false;

export default function RootLayout() {
  // Stop this being called multiple times
  useEffect(() => {
    getLocationPermissions();
  }, []);

  return (<Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false}} />
    <Stack.Protected guard={!isAuthenticated}>
      <Stack.Screen name="(auth)"/>
    </Stack.Protected>
  </Stack>);
}
