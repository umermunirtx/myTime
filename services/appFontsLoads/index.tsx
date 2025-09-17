import { FontFamily } from "@/constants/Fonts";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { LogBox } from "react-native";
import FlashMessage from "react-native-flash-message";
import { useSelector } from "react-redux";

// Define context type
interface FontContextType {
  fontsLoaded: boolean;
}

const FontUpToDate = createContext<FontContextType | undefined>(undefined);

// Define provider props
interface FontProviderProps {
  children: ReactNode;
}

const FontProvider: React.FC<FontProviderProps> = ({ children }) => {
  SplashScreen.preventAutoHideAsync();
  
  const [status, setStatus] = useState<boolean>(false);
  LogBox.ignoreAllLogs();

  const [fontsLoaded] = useFonts({
  [FontFamily.appThin]:              require('../../assets/fonts/Inter_18pt-Thin.ttf'),
  [FontFamily.appThinItalic]:        require('../../assets/fonts/Inter_18pt-ThinItalic.ttf'),

  [FontFamily.appExtraLight]:        require('../../assets/fonts/Inter_18pt-ExtraLight.ttf'),
  [FontFamily.appExtraLightItalic]:  require('../../assets/fonts/Inter_18pt-ExtraLightItalic.ttf'),

  [FontFamily.appLight]:             require('../../assets/fonts/Inter_18pt-Light.ttf'),
  [FontFamily.appLightItalic]:       require('../../assets/fonts/Inter_18pt-LightItalic.ttf'),

  [FontFamily.appRegular]:           require('../../assets/fonts/Inter_18pt-Regular.ttf'),
  [FontFamily.appItalic]:            require('../../assets/fonts/Inter_18pt-Italic.ttf'),

  [FontFamily.appMedium]:            require('../../assets/fonts/Inter_18pt-Medium.ttf'),
  [FontFamily.appMediumItalic]:      require('../../assets/fonts/Inter_18pt-MediumItalic.ttf'),

  [FontFamily.appSemiBold]:          require('../../assets/fonts/Inter_18pt-SemiBold.ttf'),
  [FontFamily.appSemiBoldItalic]:    require('../../assets/fonts/Inter_18pt-SemiBoldItalic.ttf'),

  [FontFamily.appBold]:              require('../../assets/fonts/Inter_18pt-Bold.ttf'),
  [FontFamily.appBoldItalic]:        require('../../assets/fonts/Inter_18pt-BoldItalic.ttf'),

  [FontFamily.appExtraBold]:         require('../../assets/fonts/Inter_18pt-ExtraBold.ttf'),
  [FontFamily.appExtraBoldItalic]:   require('../../assets/fonts/Inter_18pt-ExtraBoldItalic.ttf'),

  [FontFamily.appBlack]:             require('../../assets/fonts/Inter_18pt-Black.ttf'),
  [FontFamily.appBlackItalic]:       require('../../assets/fonts/Inter_18pt-BlackItalic.ttf'),
});


  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
      router.replace("/splash");
    }
  }, [fontsLoaded]);

  const auth = useSelector((state: any) => state.auth);

  return (
    <FontUpToDate.Provider value={{ fontsLoaded }}>
      {fontsLoaded ? children : null}
      <FlashMessage position="top" />
    </FontUpToDate.Provider>
  );
};

const useLoadedFont = (): FontContextType => {
  const context = useContext(FontUpToDate);
  if (!context) {
    throw new Error("useLoadedFont must be used within a FontProvider");
  }
  return context;
};

export { FontProvider, useLoadedFont };

