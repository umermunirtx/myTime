import { FontFamily } from "@/constants/Fonts";
import { useOrientation } from "@/services";
import React, { memo } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface SocialLoginItem {
  id: number;
  icon: any;
  onPress: () => void;
}

interface ThemeColors {
  grey2: string;
  grey: string;
  inputFieldBackground: string;
  primaryThemeColor: string;
}

interface OrContinueWithProps {
  colors: ThemeColors;
  socialLoginArray: SocialLoginItem[];
  onPress: () => void;
  sideTest: string;
}

const OrContinueWith: React.FC<OrContinueWithProps> = ({
  colors,
  socialLoginArray,
  onPress,
  sideTest,
}) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(wp, hp, colors);

  return (
    <View style={styles.mainView}>
      <View style={styles.container}>
        <Text style={styles.text}>
          {sideTest !== "Log In"
            ? "Don’t have an account "
            : "Already have an account "}
          <Text style={styles.link} onPress={onPress}>
            {sideTest}
          </Text>
        </Text>
      </View>

      <View style={styles.orView}>
        <View style={styles.line}></View>
        <Text style={styles.or}>or</Text>
        <View style={styles.line}></View>
      </View>

      <Text style={styles.continue}>Continue with</Text>

      <View style={styles.socialLoginView}>
        {socialLoginArray.map((item, index) => (
          <TouchableOpacity
            style={styles.iconView}
            onPress={item.onPress}
            key={index}
          >
            <Image
              source={item.icon}
              resizeMode="contain"
              style={styles.icon}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const createStyles = (
  wp: (value: number) => number,
  hp: (value: number) => number,
  colors: ThemeColors
) =>
  StyleSheet.create({
    mainView: {
      marginHorizontal: wp(5),
      marginBottom: wp(8),
    },
    orView: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      columnGap: wp(3),
    },
    line: {
      flex: 1,
      height: wp(0.3),
      marginTop: wp(1),
      backgroundColor: colors.grey,
      opacity: 0.5,
    },
    or: {
      fontSize: responsiveFontSize(2.5),
      fontFamily: FontFamily.appMedium,
      color: colors.inputFieldPlaceholder,
      marginVertical: wp(5),
    },
    continue: {
      textAlign: "center",
      fontSize: responsiveFontSize(2),
      fontFamily: FontFamily.appLight,
      color: colors.grey2,
      marginBottom: wp(8),
    },
    socialLoginView: {
      flexDirection: "row",
      justifyContent: "center",
      columnGap: wp(5),
    },
    iconView: {
      borderWidth: wp(0.2),
      borderColor: colors.inputFieldBackground,
      borderRadius: wp(10),
      paddingHorizontal: wp(6),
      paddingVertical: wp(2),
      backgroundColor: colors.inputFieldBackground,
    },
    icon: {
      width: wp(8),
      height: wp(8),
    },
    container: {
      alignItems: "center",
    },
    text: {
      fontSize: responsiveFontSize(2),
      fontFamily: FontFamily.appRegular,
      color: colors.grey2,
    },
    link: {
      fontFamily: FontFamily.appSemiBold,
      color: colors.primaryThemeColor,
    },
  });

export default memo(OrContinueWith);
