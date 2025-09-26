import {
  Description,
  Header,
  InputField,
  MainWrapper,
  ParentWrapper,
} from "@/components";
import {
  appImages,
  handleConfirmPasswordCheck,
  handleNewPasswordCheck,
  handlePasswordCheck,
  useOrientation,
  useTheme,
} from "@/services";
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
  dark: string;
  grey: string;
}

interface Errors {
  password?: string;
  newPassword?: string;
  confirmPassword?: string;
}

const UpdatePassword = () => {
  const dispatch = useDispatch();
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<Errors>({});
  const [newPassword, setNewPassword] = useState<string>("");
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const handleNewPassword = useCallback(() => {
    Keyboard.dismiss();

    if (!handlePasswordCheck(password, errors, setErrors, true)) return;
    if (!handleNewPasswordCheck(newPassword, errors, setErrors, true)) return;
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
      router.back()
  }, [password, confirmPassword, newPassword, errors, setErrors, router]);

  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  return (
    <ParentWrapper colors={colors}>
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={true}
        backIcon={true}
        userProfile={false}
        centerIcons={true}
        centerTitle={"Change Password"}
        rightIcons={false}
        notificationIcon={false}
        downloadIcon={false}
        spaceOnRightSideWhenNoIcons={0}
      />
      <MainWrapper
        colors={colors}
        showButton={true}
        onButtonPress={handleNewPassword}
        buttonTitle={"UPDATE PASSWORD"}
      >
        <Description
          text="Vestibulum sodales pulvinar accumsan raseing pulvin rhoncus neque"
          colors={colors}
        />

        <View style={styles.spaceBeweenInputs}>
          <InputField
            colors={colors}
            title={"Old Password"}
            value={password}
            leftIcon={appImages?.passwordIcon}
            placeholder="Enter old password"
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
            title={"New Password"}
            value={newPassword}
            leftIcon={appImages?.passwordIcon}
            placeholder="Enter new password"
            keyboardType="default"
            onChangeText={(text) => {
              setNewPassword(text);
              handleNewPasswordCheck(text, errors, setErrors, false);
            }}
            rightEyeIcon={true}
            showPassword={showNewPassword}
            hideValue={!showNewPassword}
            onPressEyeIcon={() => setShowNewPassword(!showNewPassword)}
            errorText={errors?.newPassword}
          />

          <InputField
            colors={colors}
            title={"Confirm Password"}
            value={confirmPassword}
            leftIcon={appImages?.passwordIcon}
            placeholder={"Confirm new password"}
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

export default UpdatePassword;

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
