import {
  DeleteAccountComponent,
  Header,
  InputField,
  MainWrapper,
  ParentWrapper
} from "@/components";
import { FontFamily } from "@/constants/Fonts";
import { appImages, handlePasswordCheck, useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { Keyboard, StyleSheet, Text } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
  
  
  interface ThemeColors {
    redDarkColor: string;
    textBlackLightColor: string;
  }
  
  
  interface Errors {
    password?: string;
  }
  
  const DeleteAccount = () => {
    const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
    const { colors } = useTheme();
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [errors, setErrors] = useState<Errors>({});

  
    const styles = createStyles(
      colors,
      windowWidth,
      windowHeight,
      isPortrait,
      wp,
      hp
    );

    const handleDeleteAccount = useCallback(() => {
        Keyboard.dismiss();
        if (!handlePasswordCheck(password, errors, setErrors, true)) return;  
        router.navigate('/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/successMessage')
      }, [password, errors, setErrors, router]);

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
            centerTitle={"Delete Account"}
            rightIcons={false}
            notificationIcon={false}
            downloadIcon={false}
            spaceOnRightSideWhenNoIcons={0}
          />
        <MainWrapper colors={colors} showButton={true} onButtonPress={handleDeleteAccount} buttonTitle={"DELETE ACCOUNT"} >
         <DeleteAccountComponent colors={colors} />

        <InputField
            colors={colors}
            // title={"Enter Password"}
            value={password}
            leftIcon={appImages?.passwordIcon}
            placeholder="Enter password"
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

          <Text style={styles.deleteText}>To delete your account, please enter your password in the field below and confirm your decision by clicking the 'Delete My Account' button.</Text>
         
        </MainWrapper>
      </ParentWrapper>
    );
  };
  
  export default DeleteAccount;
  
  const createStyles = (
    colors: ThemeColors,
    windowWidth: number,
    windowHeight: number,
    isPortrait: boolean,
    wp: (percentage: number) => number,
    hp: (percentage: number) => number
  ) => StyleSheet.create({
    deleteText:{
      color: colors.textBlackLightColor,
      fontSize: responsiveFontSize(1.8),
      fontFamily: FontFamily.appLight,
      marginHorizontal: wp(5),
      marginTop: wp(4),
      lineHeight:wp(5)
    },
  });
  