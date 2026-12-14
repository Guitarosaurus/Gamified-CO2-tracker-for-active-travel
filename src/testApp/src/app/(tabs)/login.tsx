import { Button, Text, TextInput, View } from "react-native"
import { useRouter } from "expo-router";

export default function loginScreen() {

    const router = useRouter();

    return (
    <View>
        <Text>Would you like to login</Text>
        <Text>Username/Email:</Text>
        <TextInput>Enter username/email here</TextInput>
        <Text>Password:</Text>
        <TextInput>Enter password here</TextInput>
        <Button title={"Login"} onPress={async () => (
            /*This can be replaced with a function, that verifies user*/
            router.replace("/[profile]")
        )}></Button>
        <Button title={"Not got an account? Signup here"} onPress={async () => (
            router.navigate("/signup")
        )}/>
    </View>
    )
}