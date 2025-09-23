import {
  Button,
  Header,
  InputField,
  MainWrapper,
  OrContinueWith,
  ParentWrapper,
} from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import {
  appImages,
  handleEmailCheck,
  handlePasswordCheck,
  useOrientation,
  useTheme,
} from "@/services";
import { updateUser } from "@/store/reducers/userDataSlice";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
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

interface Errors {
  email?: string;
  password?: string;
}

interface SocialLoginItem {
  id: number;
  icon: any;
  onPress: () => void;
  changeIconColor?: boolean;
}

const Signin = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<Errors>({});

  const handleSignIN = useCallback(() => {
    Keyboard.dismiss();
    if (!handleEmailCheck(email, errors, setErrors, true)) return;
    if (!handlePasswordCheck(password, errors, setErrors, true)) return;
    dispatch(updateUser({ email, password }));
    router.replace("/appFlow/(userDrawer)/(userTabs)/home");
  }, [email, password, errors, setErrors, dispatch]);

  useFocusEffect(
    useCallback(() => {
      if (__DEV__) {
        setEmail("user@yopmail.com"), setPassword("User@123");
      }
    }, [])
  );

  const socialLogin: SocialLoginItem[] = [
    {
      id: 0,
      icon: appImages.google,
      onPress: () => {},
      changeIconColor: false,
    },
    {
      id: 1,
      icon: appImages.apple,
      onPress: () => {},
      changeIconColor: true,
    },
  ];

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
        changeHeaderView={{ backgroundColor: colors.primaryThemeColor }}
        hideHeader={false}
        inVisibleHeader={true}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={false}
        backIcon={true}
      />
      <View style={{ marginHorizontal: wp(4) }}>
        <Spacer height={2} />
        <CText size={3} font="extraBold" lineHeight={36} color={colors.white}>
          {"Login"}
        </CText>
        <Spacer height={1} />
        <CText size={2} font="bold" lineHeight={24} color={colors.white}>
          {
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vitae mattis enim"
          }
        </CText>
        <Spacer height={4} />
      </View>

      <MainWrapper colors={colors}>
        <View style={[styles.spaceBeweenInputs]}>
          <InputField
            colors={colors}
            title={"Email"}
            value={email}
            leftIcon={appImages?.emailIcon}
            placeholder="Enter your email"
            keyboardType="default"
            onChangeText={(text) => {
              setEmail(text);
              handleEmailCheck(text, errors, setErrors);
            }}
            errorText={errors?.email}
          />

          <InputField
            colors={colors}
            title={"Password"}
            value={password}
            leftIcon={appImages?.passwordIcon}
            placeholder="Enter your password"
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
        </View>

        <Text
          onPress={() => {
            router.navigate("/authFlow/forgotPassword");
          }}
          style={styles.forgotPassword}
        >
          Forgot Password?
        </Text>

        <Button colors={colors} onPress={handleSignIN}>
          LOG IN
        </Button>

        <OrContinueWith
          onPress={() => {
            router.navigate("/authFlow/signup");
          }}
          colors={colors}
          socialLoginArray={socialLogin}
          sideTest={"Register"}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default Signin;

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
    forgotPassword: {
      fontFamily: FontFamily.appLight,
      fontSize: responsiveFontSize(1.8),
      color: colors.grey2,
      marginTop: wp(3),
      marginBottom: wp(8),
      alignSelf: "flex-end",
      marginHorizontal: wp(4),
    },
  });
