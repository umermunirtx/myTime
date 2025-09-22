import { useOrientation } from "@/services";
import { usePathname } from "expo-router";
import React, { ReactNode, memo } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ThemeColors {
  primaryThemeColor: string;
  white: string;
  offWhite: string;
}

interface ParentWrapperProps {
  colors: ThemeColors;
  children: ReactNode;
  backgroundColor?: string;
}

const ParentWrapper: React.FC<ParentWrapperProps> = ({
  colors,
  children,
  backgroundColor = colors.background,
}) => {
  const insets = useSafeAreaInsets();
  console.log("insets", insets);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp,
    colors
  );
  const pathname = usePathname();
  // console.log("pathname", pathname);
  const isWithOutTabsScreen = pathname?.includes("withOutTabs");
  // console.log("insets",insets)

  return (
    <View
      style={[
        styles.mainView,
        {
          backgroundColor: backgroundColor,
          marginBottom:
            Platform.OS === "ios"
              ? 0
              : isWithOutTabsScreen
              ? insets?.bottom
              : insets?.bottom,
        },
      ]}
    >
      {children}
    </View>
  );
};

const createStyles = (
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (value: number) => number,
  hp: (value: number) => number,
  colors: ThemeColors
) =>
  StyleSheet.create({
    mainView: {
      flex: 1,
    },
  });

export default memo(ParentWrapper);
