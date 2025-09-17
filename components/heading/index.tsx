import { FontFamily } from "@/constants/Fonts";
import { useOrientation } from "@/services";
import React, { memo } from "react";
import { StyleSheet, Text, TextStyle } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface ThemeColors {
  dark: string;
}

interface HeadingProps {
  text: string;
  colors?: ThemeColors;
  align?: "left" | "center" | "right";
  marginBottom?: number;
  fontSize?: number;
  style?: TextStyle;
  color?: string;
}

const Heading: React.FC<HeadingProps> = ({
  text,
  colors,
  align = "left",
  marginBottom = 4,
  fontSize = 2.2,
  style,
  color = colors?.dark || "rgba(0, 0, 0, 1)",
}) => {
  const { wp } = useOrientation();

  const styles = createStyles({
    color: color,
    align,
    marginBottom: wp(marginBottom),
    fontSize: responsiveFontSize(fontSize),
    marginHorizontal: wp(4),
  });

  return <Text style={[styles.heading, style]}>{text}</Text>;
};

interface StyleProps {
  color: string;
  align: "left" | "center" | "right";
  marginBottom: number;
  fontSize: number;
  marginHorizontal: number;
}

const createStyles = ({
  color,
  align,
  marginBottom,
  fontSize,
  marginHorizontal,
}: StyleProps) =>
  StyleSheet.create({
    heading: {
      fontFamily: FontFamily.appSemiBold,
      color,
      textAlign: align,
      marginBottom,
      fontSize,
      marginHorizontal,
    },
  });

export default memo(Heading);
