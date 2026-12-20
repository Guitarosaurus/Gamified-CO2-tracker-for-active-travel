import { useLocalSearchParams } from "expo-router"
import { StyleSheet, Text, View, Button } from "react-native"
import Fields from "../components/userFields";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function profile(){
    const local = useLocalSearchParams(); // This will be equal to the username, as we will use that in navigating
    // It'll be /username
    const [users, setUsers] = useState<string[]>([""]);
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
            const user = session?.user;

            if (!user) {
                setUsername("");
                setEmail("");
                return;
            }

            const name = user.user_metadata.name;
            setUsername(name ?? "No username");
            setEmail(user.email ?? "");
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleSignOut = async () => {
        setUsername("");
        setEmail("");
        await supabase.auth.signOut();
    }

    console.log("User details", username, email);

    return (
        <>
            <Fields params={<Text style={styles.text}>{"Name: " + users}</Text>}></Fields>
            <Fields params={<Text>{"Username: " + username}</Text>}></Fields>
            <Fields params={<Text>{"Email: " + email}</Text>}></Fields>
            <Fields params={<Button onPress={handleSignOut} title="Sign Out"/>}/>
        </>
    );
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