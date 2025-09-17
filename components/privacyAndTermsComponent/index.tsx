import { FontFamily } from "@/constants/Fonts";
import { useOrientation, useTheme } from "@/services";
import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";


interface ThemeColors {
    textBlackColor: string;
  }

const PrivacyAndTermsComponent = () => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();  
  const { colors } = useTheme();

  const styles = createStyles(colors,windowWidth, windowHeight, isPortrait, wp, hp);


  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
          pulvinar bibendum magna. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Maecenas pulvinar bibendum magna. Lorem ipsum dolor
          sit amet, consectetur adipiscing elit. Maecenas pulvinar bibendum
          magna. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Maecenas pulvinar bibendum magna. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Maecenas pulvinar bibendum magna. Lorem
          ipsum dolor sit amet, consectetur adipiscing elit. Maecenas pulvinar
          bibendum magna. Lorem ipsum dolor sit amet, consectetur adipiscing
          elit. Maecenas pulvinar bibendum magna. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Maecenas pulvinar bibendum magna.
        </Text>
    </ScrollView>
  );
};

export default PrivacyAndTermsComponent;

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
      marginHorizontal: wp(4),
    },
    text: {
      fontSize: responsiveFontSize(2),
      fontFamily: FontFamily.appRegular,
      color: colors.textBlackColor,
      lineHeight: responsiveFontSize(3),
    },
  });
