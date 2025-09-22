import { FontFamily } from "@/constants/Fonts";
import { useTheme } from "@/services";
import React, { memo } from "react";
import {
  Text as RNText,
  TextProps as RNTextProps,
  TextStyle,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

type FontType =
  | "light"
  | "regular"
  | "medium"
  | "semiBold"
  | "bold"
  | "extraBold";

const fontMap: Record<FontType, string> = {
  light: FontFamily.appLight,
  regular: FontFamily.appRegular,
  medium: FontFamily.appMedium,
  semiBold: FontFamily.appSemiBold,
  bold: FontFamily.appBold,
  extraBold: FontFamily.appExtraBold,
};

interface CTextProps extends RNTextProps {
  font?: FontType;
  size?: number;
  color?: string;
  style?: TextStyle | TextStyle[];
  children: React.ReactNode;
  lineHeight?: number;
}

const CText: React.FC<CTextProps> = ({
  font = "regular",
  size = 1.6,
  color,
  lineHeight,
  style,
  children,
  ...rest
}) => {
  const { colors } = useTheme();

  const textStyle: TextStyle = {
    fontFamily: fontMap[font],
    fontSize: responsiveFontSize(size),
    color: color ?? colors.textBlackColor,
    lineHeight: lineHeight ?? 27,
  };

  return (
    <RNText style={[textStyle, style]} {...rest}>
      {children}
    </RNText>
  );
};

export default memo(CText);
