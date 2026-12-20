import { Text, View, Button, TextInput, Alert } from "react-native"
import { useRouter } from "expo-router";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { supabase } from "@/lib/supabase";

export default function loginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    const router = useRouter();

    const handleLogin = async () => {
        const signUpResponse = await supabase.auth.signUp({
            email, password, 
            options: {
                data: { name: name },
                emailRedirectTo: '@/app/(tabs)/index',
            }
        });
        if (signUpResponse.error){
            Alert.alert("Error", signUpResponse.error.message);
            return;
        }
        if(!signUpResponse.data.session) { "Success" }
        // Do we expect to navigate to profile?
        // Replace this with rerouting to homepage when we have profile finishged
        router.replace({
            pathname: "/[profile]", 
            params: {
                profile: name
        }});
    };

    return (
    <View>
        <Text>Email:</Text>
        <TextInput placeholder="Enter email here"
            value={email}
            onChangeText={text => setEmail(text)}/>
        <Text>Password:</Text>
        <TextInput 
            secureTextEntry = {true}
            placeholder="Enter password here"
            value={password}
            onChangeText={text => setPassword(text)}/>
        <Text>Username:</Text>
        <TextInput 
            placeholder="Enter username here"
            value={name}
            onChangeText={text => setName(text)}/>
        <Button title={"SignUp"} onPress={handleLogin}/>
        <Button title={"Got an account? Login here"} onPress={async () => (
            router.navigate("/login")
        )}/>
    </View>)
}