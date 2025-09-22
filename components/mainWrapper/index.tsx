import { useOrientation } from "@/services";
import React, { ReactNode, memo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

// import {
//   KeyboardToolbar,
//   KeyboardAwareScrollView
// } from "react-native-keyboard-controller";
import { responsiveWidth } from "react-native-responsive-dimensions";
import Button from "../button";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  transparent: string;
  disabled: string;
  white: string;
  placeholderTextColor: string;
}

interface MainWrapperProps {
  children: ReactNode;
  colors: ThemeColors;
  showButton?: boolean;
  buttonTitle?: string;
  onButtonPress?: () => void;
  disableButton?: boolean;
  buttonAboveTitle?: string;
  showAboveButton?: boolean;
  onAboveButtonPress?: () => void;
  disableAboveButton?: boolean;
  transparentWithJustBorder?: boolean;
  showBorder?: boolean;
  containerStyle?: object;
  border?: boolean;
}

const MainWrapper: React.FC<MainWrapperProps> = ({
  children,
  colors,
  showButton,
  buttonTitle,
  onButtonPress,
  disableButton,
  buttonAboveTitle,
  showAboveButton,
  onAboveButtonPress,
  disableAboveButton,
  transparentWithJustBorder,
  showBorder,
  border = true,
}) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();

  return (
    <View
      style={[
        border ? styles.container : styles.border,

        border
          ? {
              paddingTop: wp(10),
              borderTopEndRadius: wp(10),
              borderTopStartRadius: wp(10),
              backgroundColor: colors.background,
            }
          : {
              backgroundColor: colors.background,
              flex: 1,
              paddingHorizontal: wp(4),
            },
      ]}
    >
      {/* <KeyboardAwareScrollView
        bottomOffset={62}
        showsVerticalScrollIndicator={false}
        extraKeyboardSpace={100}
        enabled={true}
        keyboardShouldPersistTaps="handled"
        // keyboardDismissMode="on-drag"
        // keyboardDismissMode="interactive"
        style={styles.scroll}
        contentContainerStyle={styles.content}
      > */}
      <ScrollView showsVerticalScrollIndicator={false} style={{ flexGrow: 1 }}>
        {children}
      </ScrollView>
      {/* </KeyboardAwareScrollView> */}

      {showAboveButton && (
        <Button
          aboveButton={showAboveButton}
          transparentWithJustBorder={true}
          showBorder={true}
          colors={colors}
          onPress={onAboveButtonPress}
          disable={disableAboveButton}
        >
          {buttonAboveTitle || "Next"}
        </Button>
      )}
      {showButton && (
        <Button
          colors={colors}
          onPress={onButtonPress}
          transparentWithJustBorder={transparentWithJustBorder}
          showBorder={showBorder}
          disable={disableButton}
        >
          {buttonTitle || "Next"}
        </Button>
      )}
      {/*  <KeyboardToolbar /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: "#F6EFE9",
  },
  scroll: {
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    // paddingBottom: 150,
  },
  border: {
    borderTopEndRadius: 0,
    borderTopStartRadius: 0,
    backgroundColor: "#ffffff",
  },
});

export default memo(MainWrapper);
