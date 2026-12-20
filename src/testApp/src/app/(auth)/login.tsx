import { Button, Text, TextInput, ScrollView, Alert } from "react-native"
import { useRouter } from "expo-router";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { supabase } from "@/lib/supabase";

export default function loginScreen() {

    const router = useRouter();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleLogin = async () => {
        const loginReponse = await supabase.auth.signInWithPassword({
            email, password,
        });
        if (loginReponse.error) {
            Alert.alert("Error", loginReponse.error.message);
            return;
        }
    };

    return (
    <ScrollView>
        <Text>Email:</Text>
        <TextInput placeholder="Enter email here"
            value={email}
            onChangeText={text => setEmail(text)}
            autoCapitalize="none"/>
        <Text>Password:</Text>
        <TextInput 
            placeholder="Enter password here"
            value={password}
            onChangeText={text => setPassword(text)}
            secureTextEntry = {true}/>
        <Button title={"Login"} onPress={handleLogin}/>
        <Button title={"Not got an account? Signup here"} onPress={async () => (
            router.navigate("/signup")
        )}/>
    </ScrollView>
    )
}