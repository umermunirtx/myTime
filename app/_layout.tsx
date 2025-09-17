import { FontProvider, ThemeProvider } from "@/services";
import { store } from "@/store/store";
import { router, Stack } from "expo-router";
// import { KeyboardProvider } from "react-native-keyboard-controller";
import { Provider } from "react-redux";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";

export default function RootLayout() {
  let persistor = persistStore(store);
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <FontProvider>
            {/* <KeyboardProvider> */}
              <Stack
                initialRouteName="splash"
                screenOptions={{ headerShown: false }}
              >
                <Stack.Screen
                  name="splash"
                  options={{ gestureEnabled: router.canGoBack() }}
                />
                <Stack.Screen
                  name="onBoarding"
                  options={{ gestureEnabled: router.canGoBack() }}
                />
               <Stack.Screen
                  name="authFlow"
                  options={{ gestureEnabled: router.canGoBack() }}
                />
                <Stack.Screen
                  name="appFlow"
                  options={{ gestureEnabled: router.canGoBack() }}
                /> 
              </Stack>
            {/* </KeyboardProvider> */}
          </FontProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}
