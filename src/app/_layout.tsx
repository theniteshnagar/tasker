import { Stack, ThemeProvider } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen
      name="index"
      options={{
        title: "Tasker",
        statusBarStyle: "dark",
      }}
     />
  </Stack>;
}
