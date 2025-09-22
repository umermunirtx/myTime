import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation } from "@/services";
import React, { memo } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import CText from "../CText";
import Spacer from "../spacer";

interface ThemeColors {
  dark: string;
  textBlackLightColor: string;
  white: string;
  primaryThemeColor: string;
  secondaryThemeColor: string;
}

interface AppModalProps {
  visible: boolean;
  onClose: () => void;
  message: string;
  title: string;
  colors: ThemeColors;
  navigate?: () => void;
  variant?: "primary" | "secondary";
  onPressYes?: () => void;
  onPressNo?: () => void;
}

const AppModal: React.FC<AppModalProps> = ({
  visible,
  onClose,
  title,
  message,
  colors,
  navigate,
  onPressYes,
  onPressNo,
  variant = "primary",
}) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  // useEffect(() => {
  //   if (visible) {
  //     const timer = setTimeout(() => {
  //       if (navigate) {
  //         navigate();
  //       } else {
  //         onClose();
  //       }
  //     }, 3000);

  //     return () => clearTimeout(timer);
  //   }
  // }, [visible]);

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onClose}
        style={styles.overlay}
      >
        <View style={styles.container}>
          {variant == "secondary" ? (
            <>
              <Image
                source={appImages.tickSquare}
                style={styles.icon1}
                resizeMode="contain"
              />

              <CText lineHeight={24} size={1.6} font="medium">
                {title}
              </CText>
              <Spacer height={1} />
              <View
                style={[
                  globalStyles.justifyContentSpaceBetween,
                  { gap: wp(2) },
                ]}
              >
                <Pressable
                  onPress={onPressYes}
                  style={{
                    width: wp(35),
                    backgroundColor: colors.primaryThemeColor,
                    alignItems: "center",
                    justifyContent: "center",
                    padding: wp(2),
                    borderRadius: wp(3),
                    shadowColor: "#00000066",
                    elevation: 5,
                    margin: wp(0.3),
                  }}
                >
                  <CText
                    color={colors.white}
                    font="semiBold"
                    lineHeight={24}
                    size={1.6}
                  >
                    YES
                  </CText>
                </Pressable>
                <Pressable
                  onPress={onPressNo}
                  style={{
                    width: wp(35),
                    backgroundColor: colors.primaryThemeColor,
                    alignItems: "center",
                    justifyContent: "center",
                    padding: wp(2),
                    borderRadius: wp(3),
                    shadowColor: "#00000066",
                    elevation: 4,
                    margin: wp(0.2),
                  }}
                >
                  <CText
                    color={colors.white}
                    font="semiBold"
                    lineHeight={24}
                    size={1.6}
                  >
                    NO
                  </CText>
                </Pressable>
              </View>
            </>
          ) : (
            <>
              <Image
                source={appImages.modalTick}
                style={styles.icon}
                resizeMode="contain"
              />

              <Text style={styles.title}>{title}</Text>
              <Text style={styles.message}>{message}</Text>
            </>
          )}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (val: number) => number,
  hp: (val: number) => number
) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    container: {
      marginHorizontal: wp(5),
      backgroundColor: colors.secondaryThemeColor,
      borderRadius: wp(10),
      // borderWidth: wp(0.5),
      borderColor: colors.white,
      paddingHorizontal: wp(5),
      paddingVertical: wp(8),
      alignItems: "center",
      position: "relative",
    },
    closeBtn: {
      position: "absolute",
      top: wp(4),
      right: wp(5),
      zIndex: 1,
    },
    crossIcon: {
      width: wp(5),
      height: wp(5),
    },
    icon: {
      width: wp(40),
      height: wp(40),
      marginBottom: wp(4),
    },
    icon1: {
      width: wp(15),
      height: wp(15),
      marginBottom: wp(4),
    },
    title: {
      fontSize: responsiveFontSize(2.4),
      fontFamily: FontFamily.appBold,
      color: colors.dark,
      textAlign: "center",
      marginBottom: wp(5),
    },
    message: {
      fontSize: responsiveFontSize(1.6),
      fontFamily: FontFamily.appRegular,
      color: colors.textBlackLightColor,
      textAlign: "center",
      lineHeight: responsiveFontSize(2.4),
    },
  });

export default memo(AppModal);
