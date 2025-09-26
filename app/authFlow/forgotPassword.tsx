import { Header, InputField, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import {
  appImages,
  handlePhoneCheck,
  useOrientation,
  useTheme,
} from "@/services";
import { whereToNavigateFromOTP } from "@/store/reducers/userDataSlice";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { Keyboard, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  transparent: string;
  disabled: string;
  white: string;
  placeholderTextColor: string;
  heading: string;
  grey: string;
}

interface Errors {
  email?: string;
}

const CreatePassword = () => {
  const dispatch = useDispatch();
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [phone, setPhone] = useState<string>("");
  const [errors, setErrors] = useState<Errors>({});

  const handleForgotPassword = useCallback(() => {
    Keyboard.dismiss();
    if (!handlePhoneCheck(phone, errors, setErrors, true)) return;
    dispatch(whereToNavigateFromOTP("forgotPassword"));
    router.navigate("/authFlow/otp");
  }, [phone, errors, setErrors, router]);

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
        backIconStyle={{ tintColor: colors.white }}
      />

      <View style={{ marginHorizontal: wp(4) }}>
        <Spacer height={2} />
        <CText size={3} font="extraBold" lineHeight={36} color={colors.white}>
          {"Forgot Password"}
        </CText>
        <Spacer height={1} />
        <CText size={2} font="bold" lineHeight={24} color={colors.white}>
          {
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vitae mattis enim"
          }
        </CText>
        <Spacer height={4} />
      </View>
      <MainWrapper
        colors={colors}
        showButton={true}
        onButtonPress={handleForgotPassword}
        buttonTitle={"NEXT"}
      >
        <View style={styles.spaceBeweenInputs}>
          <InputField
            colors={colors}
            title={"Phone Number"}
            value={phone}
            leftIcon={appImages?.phone}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            onChangeText={(text) => {
              setPhone(text);
              handlePhoneCheck(text, errors, setErrors);
            }}
            errorText={errors?.email}
          />
        </View>
      </MainWrapper>
    </ParentWrapper>
  );
};

export default CreatePassword;

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number
) =>
  StyleSheet.create({
    spaceBeweenInputs: {
      rowGap: wp(4),
    },
  });
