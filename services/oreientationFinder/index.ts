import { useEffect, useState } from "react";
import { Dimensions, ScaledSize } from "react-native";

// Utility functions to calculate percentages
const wp = (percentage: number, width: number) => (width * percentage) / 100;
const hp = (percentage: number, height: number) => (height * percentage) / 100;

export const useOrientation = () => {
  // Properly named getters
  const getWindowDimensions = () => Dimensions.get("window");
  const getScreenDimensions = () => Dimensions.get("screen");

  // State with matching names
  const [windowDimensions, setWindowDimensions] = useState<ScaledSize>(getWindowDimensions());
  const [screenDimensions, setScreenDimensions] = useState<ScaledSize>(getScreenDimensions());

  useEffect(() => {
    const onChange = ({ window, screen }: { window: ScaledSize; screen: ScaledSize }) => {
      setWindowDimensions(window);
      setScreenDimensions(screen);
    };

    const subscription = Dimensions.addEventListener("change", onChange);

    return () => subscription.remove();
  }, []);

  return {
    // ✅ window gives window
    windowWidth: windowDimensions.width,
    windowHeight: windowDimensions.height,

    // ✅ screen gives screen
    screenWidth: screenDimensions.width,
    screenHeight: screenDimensions.height,

    // ✅ orientation check based on window (better for UI layout)
    isPortrait: windowDimensions.height > windowDimensions.width,

    // ✅ helpers use window size by default
    wp: (percentage: number) => wp(percentage, windowDimensions.width),
    hp: (percentage: number) => hp(percentage, windowDimensions.height),
  };
};
