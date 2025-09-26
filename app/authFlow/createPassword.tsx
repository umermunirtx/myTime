import { Header, InputField, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import {
  appImages,
  handleConfirmPasswordCheck,
  handlePasswordCheck,
  useOrientation,
  useTheme,
} from "@/services";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { Keyboard, StyleSheet, View } from "react-native";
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
}

interface Errors {
  password?: string;
  confirmPassword?: string;
}

const CreatePassword = () => {
  const dispatch = useDispatch();
  const { screenNameToNavigateFromOTP } = useSelector(
    (state: any) => state.userData
  );
  console.log("screenNameToNavigateFromOTP", screenNameToNavigateFromOTP);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<Errors>({});
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const handleNewPassword = useCallback(() => {
    Keyboard.dismiss();

    if (!handlePasswordCheck(password, errors, setErrors, true)) return;

    if (
      !handleConfirmPasswordCheck(
        confirmPassword,
        errors,
        setErrors,
        true,
        password
      )
    )
      return;
    if (screenNameToNavigateFromOTP == "signup") {
      router.navigate("/authFlow/profile");
    } else {
      router.navigate({ pathname: "/authFlow/passwordUpdatedMessage" });
    }
  }, [password, confirmPassword, errors, setErrors, router]);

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
        backIconStyle={{ tintColor: colors.white }}
        changeHeaderView={{ backgroundColor: colors.primaryThemeColor }}
      />

      <View style={{ marginHorizontal: wp(4) }}>
        <Spacer height={2} />
        <CText size={3} font="extraBold" lineHeight={36} color={colors.white}>
          {screenNameToNavigateFromOTP == "signup"
            ? "Create Password"
            : "Update Password"}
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
        onButtonPress={handleNewPassword}
        buttonTitle={
          screenNameToNavigateFromOTP == "signup"
            ? "CREATE PASSWORD"
            : "UPDATE PASSWORD"
        }
      >
        <View style={styles.spaceBeweenInputs}>
          <InputField
            colors={colors}
            title={"New Password"}
            value={password}
            leftIcon={appImages?.passwordIcon}
            placeholder="Enter new password"
            keyboardType="default"
            onChangeText={(text) => {
              setPassword(text);
              handlePasswordCheck(text, errors, setErrors, false);
            }}
            rightEyeIcon={true}
            showPassword={showPassword}
            hideValue={!showPassword}
            onPressEyeIcon={() => setShowPassword(!showPassword)}
            errorText={errors?.password}
          />

          <InputField
            colors={colors}
            title={"Confirm password"}
            value={confirmPassword}
            leftIcon={appImages?.passwordIcon}
            placeholder={"Confirm your Password"}
            keyboardType={"default"}
            onChangeText={(text) => (
              setConfirmPassword(text),
              handleConfirmPasswordCheck(
                text,
                errors,
                setErrors,
                false,
                password
              )
            )}
            showPassword={showConfirmPassword}
            hideValue={!showConfirmPassword}
            rightEyeIcon={true}
            onPressEyeIcon={() => setShowConfirmPassword(!showConfirmPassword)}
            errorText={errors?.confirmPassword}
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
