import { ReactNode } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native";

export default function Fields({params} : {params: ReactNode}){
    return (
        <View style={styles.fields}>
            {params}
        </View>
    )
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
        borderRadius: 2,
        padding: 2,
    }
})