import { Stack, router } from "expo-router";

// Import the taskManager

export default function RootLayout() {
  return (<Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false}} />
  </Stack>);
}
