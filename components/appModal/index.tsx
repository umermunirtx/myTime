import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation } from "@/services";
import React, { memo, useEffect } from "react";
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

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
}

const AppModal: React.FC<AppModalProps> = ({
  visible,
  onClose,
  title,
  message,
  colors,
  navigate,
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

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        if (navigate) {
          navigate();
        } else {
          onClose();
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      transparent
      animationType="fade"
    >
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onClose}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <Image
            source={appImages.modalTick}
            style={styles.icon}
            resizeMode="contain"
          />

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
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
    title: {
      fontSize: responsiveFontSize(3),
      fontFamily: FontFamily.appExtraBold,
      color: colors.primaryThemeColor,
      marginBottom: wp(5),
    },
    message: {
      fontSize: responsiveFontSize(2),
      fontFamily: FontFamily.appRegular,
      color: colors.textBlackLightColor,
      textAlign: "center",
      lineHeight: responsiveFontSize(3),
    },
  });

export default memo(AppModal);
