import { Header, MainWrapper, ParentWrapper } from "@/components";
import AppModal from "@/components/appModal";
import CText from "@/components/CText";
import InputField from "@/components/inputField";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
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

const BuyCredits = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [amount, setAmount] = useState<string>("");
  const [modal, setModal] = useState<boolean>(false);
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
        backIcon={true}
        leftIcons={true}
        centerIcons
        centerTitle={"Wallet"}
      />
      <MainWrapper
        disableButton={amount == ""}
        showButton
        buttonTitle="Buy Credits"
        colors={colors}
        onButtonPress={() => {
          setModal(true);
          setTimeout(() => {
            setModal(false);
            setTimeout(() => {
              router.back();
            }, 200);
          }, 1000);
        }}
      >
        <CText font="medium" lineHeight={24} size={2}>
          {
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean eget pharetra arcu. Phasellus leo ."
          }
        </CText>
        <Spacer height={2} />
        <View
          style={[
            globalStyles.justifyContentSpaceBetween,
            {
              alignItems: "center",
              backgroundColor: colors.inputFieldBackground,
              padding: wp(4),

              borderRadius: wp(3),
            },
          ]}
        >
          <CText font="bold" lineHeight={27} size={2.2}>
            {"My Points"}
          </CText>
          <CText
            color={colors.primaryThemeColor}
            font="bold"
            lineHeight={27}
            size={2}
          >
            {"300"}
          </CText>
        </View>
        <Spacer height={2} />
        <CText font="bold" lineHeight={30} size={2.5}>
          {"Buy Coins"}
        </CText>
        <Spacer height={2} />
        <CText lineHeight={24} size={2}>
          {"1$ is equal to 10 Points."}
        </CText>
        <Spacer height={2} />
        <InputField
          leftIcon={appImages.amount}
          placeholder="Enter amount"
          title={"Amount"}
          colors={colors}
          keyboardType="numeric"
          maxLength={10}
          value={amount}
          onChangeText={(text) => {
            setAmount(text);
          }}
        />
        <Spacer height={2} />
        {amount && (
          <CText
            font="bold"
            color={colors.primaryThemeColor}
            lineHeight={30}
            size={2.5}
          >
            {"You will receive 100 coins"}
          </CText>
        )}
      </MainWrapper>
      <AppModal
        colors={colors}
        visible={modal}
        onClose={() => {
          //   setModal(false);
        }}
        title="Credits Added Successfully"
        message="You've successfully added credits to your wallet. You can now use them to book and manage queue reservations easily"
      />
    </ParentWrapper>
  );
};

export default BuyCredits;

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
    itemContainer: {
      marginBottom: wp(3),
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: wp(4),
      paddingVertical: wp(4),
      flexDirection: "row",
      borderRadius: wp(2),
    },
  });
