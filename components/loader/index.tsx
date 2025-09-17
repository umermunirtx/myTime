import { useOrientation } from "@/services";
import React, { memo } from "react";
import { StyleSheet, View } from "react-native";
import { Chase } from "react-native-animated-spinkit";

interface ThemeColors {
  primaryThemeColor: string;
}

interface SpinnerProps {
  colors: ThemeColors;
  style?: object;
  size?: number;
  isLoading: boolean;
}

const Loader = ({ colors, style, size = 10, isLoading }: SpinnerProps) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(windowWidth, windowHeight, isPortrait, wp, hp);
  if (!isLoading) return null;
  return (
    <View style={[styles.container, style]}>
      <Chase
        color={colors?.primaryThemeColor}
        size={wp(size)}
        animating={isLoading}
      />
    </View>
  );
};
export default memo(Loader);

const createStyles = (
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: any,
  hp: any
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  });
