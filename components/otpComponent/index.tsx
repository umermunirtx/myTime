import { FontFamily } from "@/constants/Fonts";
import { handleOTPCheck, useOrientation } from "@/services";
import React, { memo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface ThemeColors {
  primaryThemeColor: string;
  otpBackground: string;
  redColor: string;
  greenColor: string;
  textBlackLightColor: string;
}

interface OTPComponentProps {
  colors: ThemeColors;
  OTP: string;
  setOTP: (otp: string) => void;
  errors?: any;
  setErrors?: (errors: any) => void;
  isFocused?: boolean;
  time: number;
  handleResendOTP: () => void;
}

const OTPComponent: React.FC<OTPComponentProps> = ({ colors, OTP, setOTP, setErrors, errors, isFocused, time, handleResendOTP }) => {
    const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
    const styles = createStyles(windowWidth, windowHeight, isPortrait, wp, hp, colors,time);

    return (
    <View
      style={styles.mainView}
    >
      <OtpInput
        focusColor={colors.primaryThemeColor}
        autoFocus={true}
        focusStickBlinkingDuration={500}
        numberOfDigits={6}
        placeholder="-------"
        // value={OTP}
        onTextChange={(text) => 
        {
          const g = handleOTPCheck(text, errors, setErrors, false)
          setOTP(text)
        }
        }
        onFilled={(text) => {}}
        theme={{
          containerStyle: styles.container,
          pinCodeContainerStyle: styles.pinCodeContainer,
          pinCodeTextStyle: styles.pinCodeText,
        }}
      />
      {errors?.otp && OTP != '' && <Text style={styles.errorText}>{errors?.otp}</Text>}

      <View style={styles.descriptionContainer}>
        <Text style={styles.resendOTPTime}>00:{time < 10 ? `0${time}` : time}</Text>
        <Text onPress={handleResendOTP} style={styles.resendOTPSendAgain}>Send Again</Text>
      </View>
    </View>
  );
};

const createStyles = (
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (value: number) => number,
  hp: (value: number) => number,
  colors: ThemeColors,
  time: number
) =>
  StyleSheet.create({
  mainView: {
    paddingHorizontal: wp(5) ,
    paddingVertical: wp(10) ,
  },
  container: {},
  pinCodeContainer: {
    backgroundColor: colors.otpBackground,
    height:wp(12),
    width: wp(12),
    borderRadius: wp(3),
  },
  pinCodeText: {
    fontSize: responsiveFontSize(2),
    fontFamily: FontFamily.appRegular,
    // lineHeight: widthPixel(24),
  },
  errorText: {
    fontSize: responsiveFontSize(1.6),
    fontFamily: FontFamily.appRegular,
    marginVertical:  wp(2) ,
    color:colors.redColor,
  },
  descriptionContainer: {
    rowGap:wp(2),
    marginTop:wp(14),
    alignItems:'center',
  },
  resendOTPTime: {
    fontFamily:FontFamily.appMedium,
    fontSize:responsiveFontSize(3),
    color:colors.redColor,
  },
  resendOTPSendAgain: {
    fontFamily:FontFamily.appRegular,
    fontSize:responsiveFontSize(2),
    color: time===0 ? colors.primaryThemeColor : colors.textBlackLightColor,

  }
});

export default memo(OTPComponent);
