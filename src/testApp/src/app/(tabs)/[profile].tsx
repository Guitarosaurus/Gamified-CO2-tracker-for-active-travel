import { useLocalSearchParams } from "expo-router"
import { StyleSheet, Text, View } from "react-native"
import Fields from "../components/userFields";

export default function profile(){
    const local = useLocalSearchParams();

    return (
        <>
            <Fields params={<Text style={styles.text}>{"Name: " + local.name}</Text>}></Fields>
            <Fields params={<Text>{"Username: " + local.username}</Text>}></Fields>
            <Fields params={<Text>{"Email: " + local.email}</Text>}></Fields>
        </>
    );
    
    <Text>{"This is where the profile will be. This is currently the profile for" + local.name}</Text>
}

const styles = StyleSheet.create({
    fields: {
        flex: 1,
        backgroundColor: "#39b3f0",
        justifyContent: "center",
        alignItems: "center",
        height: 50,
        color: "black",
        borderColor: "#297796",
        borderWidth: 1,
        borderRadius: 2,
        padding: 2,
    },
    text: {
        color: "white"
    }
})