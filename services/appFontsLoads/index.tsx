import { FontFamily } from "@/constants/Fonts";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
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
    [FontFamily.appThin]: require("../../assets/fonts/Nunito-Italic.ttf"),
    [FontFamily.appThinItalic]: require("../../assets/fonts/Nunito-Italic.ttf"),

    [FontFamily.appExtraLight]: require("../../assets/fonts/Nunito-ExtraLight.ttf"),
    [FontFamily.appExtraLightItalic]: require("../../assets/fonts/Nunito-ExtraLightItalic.ttf"),

    [FontFamily.appLight]: require("../../assets/fonts/Nunito-Light.ttf"),
    [FontFamily.appLightItalic]: require("../../assets/fonts/Nunito-LightItalic.ttf"),

    [FontFamily.appRegular]: require("../../assets/fonts/Nunito-Regular.ttf"),
    [FontFamily.appItalic]: require("../../assets/fonts/Nunito-Regular.ttf"),

    [FontFamily.appMedium]: require("../../assets/fonts/Nunito-Medium.ttf"),
    [FontFamily.appMediumItalic]: require("../../assets/fonts/Nunito-MediumItalic.ttf"),

    [FontFamily.appSemiBold]: require("../../assets/fonts/Nunito-SemiBold.ttf"),
    [FontFamily.appSemiBoldItalic]: require("../../assets/fonts/Nunito-SemiBoldItalic.ttf"),

    [FontFamily.appBold]: require("../../assets/fonts/Nunito-Bold.ttf"),
    [FontFamily.appBoldItalic]: require("../../assets/fonts/Nunito-BoldItalic.ttf"),

    [FontFamily.appExtraBold]: require("../../assets/fonts/Nunito-ExtraBold.ttf"),
    [FontFamily.appExtraBoldItalic]: require("../../assets/fonts/Nunito-ExtraBoldItalic.ttf"),

    [FontFamily.appBlack]: require("../../assets/fonts/Nunito-Black.ttf"),
    [FontFamily.appBlackItalic]: require("../../assets/fonts/Nunito-BlackItalic.ttf"),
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
