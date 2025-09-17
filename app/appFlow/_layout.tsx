import { router, Stack } from "expo-router";

export default function AppFlowLayout() {
  return (
    <Stack  screenOptions={{headerShown: false}}>
      <Stack.Screen name="(userDrawer)" options={{gestureEnabled:router.canGoBack()}} />
    </Stack>
  );
}