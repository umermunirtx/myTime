import {
  Description,
  Header,
  Heading,
  InputField,
  MainWrapper,
  ParentWrapper,
} from "@/components";
import {
  appImages,
  handleEmailCheck,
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
  const [email, setEmail] = useState<string>("");
  const [errors, setErrors] = useState<Errors>({});

  const handleForgotPassword = useCallback(() => {
    Keyboard.dismiss();
    if (!handleEmailCheck(email, errors, setErrors, true)) return;
    dispatch(whereToNavigateFromOTP("forgotPassword"));
    router.navigate("/authFlow/otp");
  }, [email, errors, setErrors, router]);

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

      <Heading color={colors.white} text="Forgot Password" colors={colors} />
      <Description
        color={colors.white}
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean eget pharetra arcu. Phasellus leo ."
        colors={colors}
      />
      <MainWrapper
        colors={colors}
        showButton={true}
        onButtonPress={handleForgotPassword}
        buttonTitle={"NEXT"}
      >
        <View style={styles.spaceBeweenInputs}>
          <InputField
            colors={colors}
            title={"Email"}
            value={email}
            leftIcon={appImages?.emailIcon}
            placeholder="Enter email"
            keyboardType="default"
            onChangeText={(text) => {
              setEmail(text);
              handleEmailCheck(text, errors, setErrors);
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
