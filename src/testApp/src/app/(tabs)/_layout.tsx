import { StyleSheet } from "react-native";
import AppTabs from "../components/app-tabs";

export default function TabLayout(){

    return (<AppTabs />)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topButton : {
        height: 50,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "black",
    }
})