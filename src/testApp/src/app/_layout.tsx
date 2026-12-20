import { Stack } from "expo-router";

// Import the taskManager
import { useEffect, useState } from "react";
import getLocationPermissions from "./tasks";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { ActivityIndicator, Alert } from "react-native";

const isAuthenticated = false;

export default function RootLayout() {

  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Stop this being called multiple times
  useEffect(() => {
    getLocationPermissions();

    // _ used as we do not need the event returned currently
    const { data: {subscription}} = supabase.auth.onAuthStateChange((_,changedSession) => {
      setSession(changedSession);
      setLoading(false);
    })

    const authentication = async () => {
      const { data, error } = await supabase.auth.getSession();
      if(error) {
        Alert.alert(
          "Authentication error",
          error.message
        ); 
        setLoading(false);
        return; 
      };
      setSession(data.session)
      setLoading(false);
    };

    authentication();
  }, []);

  if(loading) { return <ActivityIndicator style={{ flex: 1}} />}

  return (<Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false}} />
    <Stack.Protected guard={session === null}>
      <Stack.Screen name="(auth)"/>
    </Stack.Protected>
  </Stack>);
}
