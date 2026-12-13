import { Tabs } from "expo-router";
import { AntDesign, Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function TabsLayout() {
    return <Tabs
        screenOptions={{
            tabBarActiveTintColor: "#313131"
        }}
    >
        <Tabs.Screen
            name="index"
            options={{
                headerTitle: "Tasker",
                tabBarIcon: ({ focused, color }) => <AntDesign color={"#313131"} name={focused ? "home" : "home"} size={25} />
            }} />
        <Tabs.Screen
            name="setting"
            options={{
                headerTitle: "Settings",
                tabBarIcon: ({ focused, color }) => <AntDesign color={"#313131"} name={focused ? "setting" : "setting"} size={25} />

            }} />
    </Tabs>;
}
