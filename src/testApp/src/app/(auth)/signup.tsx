import { Text, View, Button, TextInput, Alert } from "react-native"
import { useRouter } from "expo-router";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function loginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    const router = useRouter();

    const handleLogin = async () => {
        const signUpResponse = await authClient.signUp.email({
            email, password, name
        });
        if (signUpResponse.error){
            Alert.alert("Error", signUpResponse.error.message);
            return;
        }
        // This is invalid, needs to reference users unique username. Also need
        // Consulation on which page we expect to navigate to
        router.replace("/[profile]");
    };

    return (
    <View>
        <Text>Email:</Text>
        <TextInput placeholder="Enter email here"
            value={email}
            onChangeText={text => setEmail(text)}/>
        <Text>Password:</Text>
        <TextInput 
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