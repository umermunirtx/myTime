import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation, useTheme } from "@/services";
import { Image } from "expo-image";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

import { useSelector } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  white: string;
  grey4: string;
}

const SuccessMessage: React.FC = () => {
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { user, isSurvey } = useSelector((state: any) => state.userData);
  const { colors, theme } = useTheme();
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => {
        router.replace("/appFlow/(userDrawer)/(userTabs)/home");
      }, 1000);

      return () => clearTimeout(timer);
    }, [])
  );

  return (
    <View style={styles.container}>
      <StatusBar
        translucent={true}
        backgroundColor={colors.transparent}
        barStyle={theme == "dark" ? "light-content" : "dark-content"}
      />
      <View style={styles.contentContainer}>
        <Image
          source={appImages.profileComplted}
          contentFit="contain"
          style={styles.image}
        />
        <Text style={styles.title}>Profile Created</Text>
        <Text style={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce ac
          eleifend purus.{" "}
        </Text>
      </View>
    </View>
  );
};

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.primaryThemeColor,
    },
    contentContainer: {
      rowGap: wp(5),
      alignItems: "center",
    },
    image: {
      width: wp(30),
      height: wp(30),
      marginBottom: wp(3),
    },
    title: {
      fontSize: responsiveFontSize(3),
      fontFamily: FontFamily.appBold,
      color: colors.white,
    },
    description: {
      fontSize: responsiveFontSize(2),
      fontFamily: FontFamily.appRegular,
      color: colors.grey4,
      width: wp(80),
      textAlign: "center",
      lineHeight: responsiveFontSize(3),
    },
  });

export default SuccessMessage;
