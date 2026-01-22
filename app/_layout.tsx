import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack
    screenOptions={{
        headerStyle:{
            backgroundColor:"#56f120",
        }    }}
    >
      <Stack.Screen name="index" options={{ title: 'Home', headerShown: false }} />s
      <Stack.Screen name="about" options={{ title: 'About', headerShown: true }} />
    </Stack>
  );
}
