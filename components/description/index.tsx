import { FontFamily } from "@/constants/Fonts";
import { useOrientation } from "@/services";
import React, { memo } from "react";
import { StyleSheet, Text, TextStyle } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface ThemeColors {
  textBlackLightColor: string;
}

interface DescriptionProps {
  text: string;
  colors?: ThemeColors;
  align?: "left" | "center" | "right";
  marginBottom?: number;
  fontSize?: number;
  style?: TextStyle;
  color?: string;
}

const Description: React.FC<DescriptionProps> = ({
  text,
  colors,
  align = "left",
  marginBottom = 5,
  fontSize = 1.6,
  style,
  color = colors?.textBlackLightColor || "rgba(52, 52, 52, 1)",
}) => {
  const { wp } = useOrientation();

  const styles = createStyles({
    color: color,
    align,
    marginBottom: wp(marginBottom),
    fontSize: responsiveFontSize(fontSize),
    lineHeight: responsiveFontSize(2.4),
  });

  return <Text style={[styles.description, style]}>{text}</Text>;
};

interface StyleProps {
  color: string;
  align: "left" | "center" | "right";
  marginBottom: number;
  fontSize: number;
  lineHeight: number;
}

const createStyles = ({
  color,
  align,
  marginBottom,

  fontSize,
  lineHeight,
}: StyleProps) =>
  StyleSheet.create({
    description: {
      fontFamily: FontFamily.appMedium,
      color,
      textAlign: align,
      marginBottom,

      fontSize,
      lineHeight,
    },
  });

export default memo(Description);
