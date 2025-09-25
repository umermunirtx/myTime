import { appImages, useOrientation, useTheme } from "@/services";
import React, { useEffect } from "react";
import { StatusBar, StyleSheet, View } from "react-native";

import { Image } from "expo-image";
import { router } from "expo-router";
import { useSelector } from "react-redux";

interface ThemeColors {
  white: string;
}

const Splash: React.FC = () => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { user, isSurvey, userRole } = useSelector(
    (state: any) => state.userData
  );
  const { colors, theme, setThemeManually } = useTheme();
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      // if (isSurvey) {
      //   if (user?.email && user?.password && userRole == 'User') {
      //     router.replace('/appFlow/(userDrawer)/(userTabs)/home');
      //   }
      //   else if (user?.email && user?.password && userRole != 'User') {
      //     router.replace("/appFlow/(eventOrganizerDrawer)/(eventOrganizerTabs)/home");
      //   }
      //   else{
      //     router.replace("/authFlow/accountType");
      //   }
      // } else {
      router.replace({ pathname: "/onBoarding" });
      // }
    }, 2000);

    return () => clearTimeout(timeout);
  }, [isSurvey, user, router]);

  return (
    <View style={styles.container}>
      <StatusBar
        translucent={true}
        backgroundColor={colors.transparent}
        barStyle={theme == "dark" ? "light-content" : "dark-content"}
      />
      <Image
        source={appImages.logo}
        contentFit="contain"
        style={styles.imageStyle}
      />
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
      backgroundColor: colors.white,
    },
    imageStyle: {
      width: wp(50),
      height: wp(50),
    },
  });

export default Splash;
