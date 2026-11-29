import * as Location from 'expo-location';
import { Stack } from "expo-router";
import { useEffect, useState } from "react";

export default function RootLayout() {
  return (<Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false}} />
  </Stack>);
}
