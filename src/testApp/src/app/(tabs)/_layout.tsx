import Ionicons from "@react-native-vector-icons/ionicons/static";
import { Tabs } from 'expo-router';
import { PlatformPressable } from "expo-router/build/react-navigation";
import { StyleSheet } from "react-native";
import AppTabs from "../components/app-tabs";

export default function TabLayout(){

    return (<AppTabs />)
    //const router = useRouter();

    // This will evetually be quiried, for now starting implementation.
    const isAuth = true;

    return (
        <>
            {/* <Pressable 
                style={styles.topButton}
                onPress={() => router.navigate("/[profile]")}
            >
                <Text>Profile</Text>
            </Pressable> */}
            <Tabs screenOptions={{
                tabBarActiveTintColor: '#ffd33d',
                headerStyle: {
                    backgroundColor: '#25292e',
                },
                headerShadowVisible: false,
                headerTintColor: '#fff',
                tabBarStyle: {
                    backgroundColor: '#25292e',
                },
            }}>
                <Tabs.Screen 
                name="index" 
                options={{ 
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'home-sharp': 'home-outline'} color={color} size={24} />
                    ),
                }} />
                <Tabs.Screen name="stats" options={{ 
                    title: 'Stats',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'information-circle': 'information-circle-outline'} color={color} size={24} />
                    ),
                }} />
                <Tabs.Screen name="addRoute" options={{
                    title: 'Add a route',
                    tabBarIcon: ({color, focused}) => (
                        <Ionicons name={focused ? 'add-circle' : 'add-circle-outline'} color={color} size={24} />
                    ),
                }} />
                <Tabs.Screen name="maps" options={{ 
                    title: 'Maps',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'map': 'map-outline'} color={color} size={24} />
                    ),
                }} />
                <Tabs.Screen name="[profile]" options={{
                    title: "Profile",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'person': 'person-outline'} color={color} size={24} />
                    ),
                    href: !isAuth ? null : {
                        pathname: "/[profile]",
                        params: {
                            profile: "test",
                        },
                    }
                }}/>
                <Tabs.Screen name="login" options={{
                    title: "Login",
                    tabBarIcon: ({color, focused}) => (
                        <Ionicons name={focused ? 'person': 'person-outline'} color={color} size={24} />
                    ),
                    href: isAuth ? null : "/login",
                }}
                />
                <Tabs.Screen name="signup" options={{
                    href: null
                }} />
            </Tabs>
        </>
    );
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