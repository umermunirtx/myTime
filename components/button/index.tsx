import { FontFamily } from "@/constants/Fonts";
import { useOrientation } from "@/services";
import * as Haptics from "expo-haptics";
import React, { ReactNode, memo } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface ThemeColors {
  primaryThemeColor: string;
  white: string;
  transparent: string;
  disabled: string;
  redColor: string;
}

interface ButtonProps {
  colors: ThemeColors;
  changeMainContainerStyle?: ViewStyle;
  lablelStyle?: TextStyle;
  disable?: boolean;
  showBorder?: boolean;
  changeContainerStyle?: ViewStyle;
  onPress?: () => void;
  children: ReactNode;
  type?: "default" | "delete";
  absolutePosition?: boolean;
  transparentWithJustBorder?: boolean;
  aboveButton?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  colors,
  changeMainContainerStyle,
  lablelStyle,
  disable = false,
  showBorder,
  changeContainerStyle,
  onPress,
  children,
  type = "default",
  absolutePosition = false,
  transparentWithJustBorder = false,
  aboveButton = false,
}) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(windowWidth, windowHeight, isPortrait, wp, hp);

  const handlePress = () => {
    if (Platform.OS != "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    if (onPress) {
      onPress();
    }
  };

  return (
    <View
      style={[
        absolutePosition ? styles.position : {},
        styles.mainContainer,
        changeMainContainerStyle,
        {
          paddingBottom: aboveButton ? wp(2) : wp(6),
          paddingTop: wp(4),
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        disabled={disable}
        style={[
          styles.container,
          {
            backgroundColor: disable
              ? colors.disabled
              : transparentWithJustBorder
              ? colors.transparent
              : type === "delete"
              ? colors.redColor
              : colors.primaryThemeColor,
            borderWidth: showBorder ? wp(0.5) : 0,
            borderColor: colors.primaryThemeColor,
          },
          changeContainerStyle,
        ]}
        onPress={handlePress}
      >
        <Text
          style={[
            styles.label,
            {
              textTransform: "uppercase",
              color: transparentWithJustBorder
                ? colors.primaryThemeColor
                : colors.white,
            },
            lablelStyle,
          ]}
        >
          {children}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const createStyles = (
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: any,
  hp: any
) =>
  StyleSheet.create({
    mainContainer: {
      // width: "100%",
    },
    position: {
      position: "absolute",
      bottom: 0,
      right: 0,
      left: 0,
    },
    container: {
      width: "100%",
      height: wp(14),
      alignItems: "center",
      alignSelf: "center",
      flexDirection: "row",
      justifyContent: "center",
      borderRadius: wp(14),
    },
    label: {
      fontFamily: FontFamily.appSemiBold,
      fontSize: responsiveFontSize(2),

      // lineHeight: wp(28),
    },
  });

export default memo(Button);
