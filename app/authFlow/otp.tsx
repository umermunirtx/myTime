import {
  Description,
  Header,
  Heading,
  MainWrapper,
  OTPComponent,
  ParentWrapper,
} from "@/components";
import { handleOTPCheck, useOrientation, useTheme } from "@/services";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Keyboard, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  transparent: string;
  disabled: string;
  white: string;
  placeholderTextColor: string;
  heading: string;
  grey: string;
  grey2: string;
}

interface Errors {}

const OTP = () => {
  const dispatch = useDispatch();
  const { screenNameToNavigateFromOTP } = useSelector(
    (state: any) => state.userData
  );
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [otp, setOTP] = useState<string>("");
  const [time, setTime] = useState<number>(60);
  const [errors, setErrors] = useState<Errors>({});

  useFocusEffect(
    useCallback(() => {
      const interval = setInterval(() => {
        setTime((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => {
        clearInterval(interval);
      };
    }, [])
  );

  const handleOTPVerify = useCallback(() => {
    Keyboard.dismiss();
    if (!handleOTPCheck(otp, errors, setErrors, true)) return;
    if (screenNameToNavigateFromOTP == "signup") {
      // router.replace("/authFlow/profile");
      router.replace("/authFlow/createPassword");
    } else {
      router.replace("/authFlow/createPassword");
    }
  }, [otp, errors, setErrors, router]);

  const handleResendOTP = useCallback(() => {
    setTime(60);
  }, []);

  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  return (
    <ParentWrapper backgroundColor={colors.primaryThemeColor} colors={colors}>
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={true}
        backIcon={true}
        changeHeaderView={{ backgroundColor: colors.primaryThemeColor }}
      />
      <Heading color={colors.white} text="Verify Your Email" colors={colors} />
      <Description
        color={colors.white}
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean eget pharetra arcu. Phasellus leo ."
        colors={colors}
      />{" "}
      <MainWrapper
        colors={colors}
        showButton={true}
        onButtonPress={handleOTPVerify}
        buttonTitle={"VERIFY"}
      >
        <OTPComponent
          colors={colors}
          OTP={otp}
          setOTP={setOTP}
          setErrors={setErrors}
          errors={errors}
          time={time}
          handleResendOTP={handleResendOTP}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default OTP;

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number
) => StyleSheet.create({});
