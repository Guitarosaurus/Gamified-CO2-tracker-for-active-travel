import { Text, View, Button } from "react-native"
import { useRouter } from "expo-router";

export default function loginScreen() {

    const router = useRouter();

    return (
    <View>
        <Text>Would you like to signup</Text>
        <Button title={"Got an account? Login here"} onPress={async () => (
            router.navigate("/login")
        )}/>
    </View>)
}