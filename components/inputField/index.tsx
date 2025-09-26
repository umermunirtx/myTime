import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation } from "@/services";
import { Image } from "expo-image";
import React, { memo } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  dark: string;
  grey: string;
  inputFieldBackground: string;
  inputFieldPlaceholder: string;
  grey3: string;
}

type InputFieldProps = {
  onPressInputField?: () => void;
  colors: ThemeColors;
  placeholder: string;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  hideValue?: boolean;
  multiLineStatus?: boolean;
  numberOfLinesToShow?: number;
  isEditable?: boolean;
  textAlign?: "auto" | "top" | "bottom" | "center";
  value: string;
  onChangeText: (text: string) => void;
  changeInputStyle?: object;
  title?: string;
  leftIcon?: any;
  rightEyeIcon?: any;
  onPressEyeIcon?: () => void;
  errorText?: string;
  showPassword?: boolean;
  changeContainer?: object;
  onFocus?: () => void;
  onBlur?: () => void;
  changeMainContainer?: object;
  maxLength?: number;
  rightIcon?: any;
  onPressHitSlope?:number|object
};

const InputField: React.FC<InputFieldProps> = ({
  onPressInputField,
  colors,
  placeholder,
  keyboardType,
  hideValue,
  multiLineStatus,
  numberOfLinesToShow,
  isEditable,
  textAlign,
  value,
  onChangeText,
  changeInputStyle,
  title,
  leftIcon,
  rightEyeIcon,
  onPressEyeIcon,
  errorText,
  showPassword,
  changeContainer,
  onFocus,
  onBlur,
  changeMainContainer,
  maxLength,
  rightIcon,
  onPressHitSlope=100
}) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(windowWidth, windowHeight, isPortrait, wp, hp);

  return (
    <View style={[styles.mainContainer, changeMainContainer]}>
      {title && (
        <Text style={[styles.titleStyle, { color: colors.dark }]}>{title}</Text>
      )}

      <TouchableOpacity
      // hitSlop={onPressHitSlope}
    
        activeOpacity={onPressInputField ? 0.7 : 1}
        onPress={onPressInputField}
        // style={[styles.mainContainer, changeMainContainer]}
      >
        <View
          style={[
            styles.Container,
            {
              backgroundColor: colors.inputFieldBackground,
              borderColor: colors.inputFieldBackground,
              ...changeContainer,
            },
          ]}
        >
          {leftIcon && (
            <Image
              source={leftIcon}
              contentFit="contain"
              style={[
                styles.leftIconStyle,
                // { tintColor: colors.placeholderTextColor }
              ]}
            />
          )}

          <TextInput
            placeholderTextColor={colors.inputFieldPlaceholder}
            selectionColor={colors.primaryThemeColor}
            secureTextEntry={hideValue}
            keyboardType={keyboardType}
            style={[
              styles.inputFieldStyle,
              { color: colors.dark, ...changeInputStyle },
            ]}
            multiline={multiLineStatus}
            numberOfLines={numberOfLinesToShow}
            placeholder={placeholder}
            onChangeText={onChangeText}
            value={value}
            editable={isEditable}
            textAlignVertical={textAlign}
            onFocus={onFocus}
            onBlur={onBlur}
            maxLength={maxLength}
          />

          {rightIcon && (
            <Image
              source={rightIcon}
              contentFit="contain"
              style={[styles.rightIconStyle]}
            />
          )}

          {rightEyeIcon && (
            <TouchableOpacity onPress={onPressEyeIcon}>
              <Image
                source={
                  showPassword
                    ? appImages.hideEyeRightIcon
                    : appImages.eyeRightIcon
                }
                contentFit="contain"
                style={[styles.rightIconStyle, { tintColor: colors.grey3 }]}
              />
            </TouchableOpacity>
          )}
        </View>

        {errorText && (
          <View style={styles.pt5}>
            <Text style={[styles.errorText, { color: colors.redColor }]}>
              {errorText}
            </Text>
          </View>
        )}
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
      paddingBottom: 0,

      // rowGap: wp(5),
    },
    Container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      columnGap: wp(2),
      borderRadius: wp(2.5),
      textAlign: "center",
      paddingHorizontal: wp(5),
      width: "100%",
      borderWidth: wp(0.3),
    },
    inputFieldStyle: {
      width: "100%",
      flex: 1,
      fontFamily: FontFamily.appRegular,
      fontSize: responsiveFontSize(2),
      height: wp(12),
    },
    leftIconStyle: {
      width: wp(6),
      height: wp(6),
      tintColor: "#252323",
    },
    rightIconStyle: {
      width: wp(6),
      height: wp(6),
      tintColor: "#252323",
    },
    filterIconStyle: {
      width: wp(6),
      height: wp(6),
    },
    calenderIconStyle: {
      width: wp(6),
      height: wp(6),
    },
    titleStyle: {
      fontFamily: FontFamily.appMedium,
      fontSize: responsiveFontSize(2),
      marginBottom: wp(2.5),
    },
    pt5: {
      paddingTop: wp(2),
    },
    errorText: {
      fontSize: responsiveFontSize(1.6),
      fontFamily: FontFamily.appRegular,
    },
    locationIconStyle: {
      width: wp(6),
      height: wp(6),
    },
    rightCrossIconStyle: {
      width: wp(6),
      height: wp(6),
    },
  });

export default memo(InputField);
