import { Header, MainWrapper, ParentWrapper } from "@/components";
import AppModal from "@/components/appModal";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import {
  responsiveFontSize,
  responsiveHeight,
} from "react-native-responsive-dimensions";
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

const TicketDetails = () => {
  const { isCompleted } = useLocalSearchParams();
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [cancel, setCancel] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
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
        centerIcons={true}
        centerTitle={"Ticket Details"}
      />
      <MainWrapper colors={colors}>
        <CText font="bold" lineHeight={27} size={1.8}>
          {"Orange Bank – Downtown"}
        </CText>
        <Spacer height={1} />
        <View
          style={{
            flexDirection: "row",
            gap: wp(3),
            alignItems: "center",
          }}
        >
          <Image
            source={appImages.location}
            style={{
              height: responsiveHeight(2.5),
              width: responsiveHeight(2.5),
            }}
          />
          <CText color={colors.grey} font="semiBold" lineHeight={24} size={1.8}>
            {"123 Main Street, Downtown • 2.5 km away"}
          </CText>
        </View>
        <Spacer height={2} />
        <Image
          source={appImages.map}
          resizeMode="stretch"
          style={{
            height: responsiveHeight(14),
            width: wp(92),
            overflow: "hidden",
            borderRadius: wp(3),
          }}
        />
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={1.8}>
          {"Services"}
        </CText>
        <Spacer height={2} />
        <CText color={colors.grey1} font="semiBold" lineHeight={27} size={1.8}>
          {"Account Opening"}
        </CText>
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={1.8}>
          {"Queue Status"}
        </CText>
        <Spacer height={2} />
        <Pressable
          style={[
            {
              borderRadius: wp(3),
              marginBottom: wp(3),
              padding: wp(4),
              shadowColor: "#00000066",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 2,
            },
          ]}
        >
          <View
            style={[
              globalStyles.justifyContentSpaceBetween,
              {
                gap: wp(3),
                alignItems: "center",
              },
            ]}
          >
            <CText font="semiBold" lineHeight={24} size={1.6}>
              {"Ticket Number"}
            </CText>

            <CText
              color={colors.secondaryThemeColor}
              font="bold"
              lineHeight={27}
              size={1.6}
            >
              {"A021"}
            </CText>
          </View>
          <Spacer height={2} />
          <View
            style={[
              globalStyles.justifyContentSpaceBetween,
              {
                gap: wp(3),
                alignItems: "center",
              },
            ]}
          >
            <CText font="semiBold" lineHeight={24} size={1.6}>
              {"Queue Position"}
            </CText>

            <CText
              color={colors.grey1}
              font="medium"
              lineHeight={27}
              size={1.6}
            >
              {isCompleted == "true" ? "Service Complete" : "4 People Ahead"}
            </CText>
          </View>
          <Spacer height={2} />
          {isCompleted == "false" ? (
            <>
              <View
                style={[
                  globalStyles.justifyContentSpaceBetween,
                  {
                    gap: wp(3),
                    alignItems: "center",
                  },
                ]}
              >
                <CText font="semiBold" lineHeight={24} size={1.6}>
                  {"Estimated Wait"}
                </CText>

                <CText
                  color={colors.grey1}
                  font="medium"
                  lineHeight={27}
                  size={1.6}
                >
                  {"12-15 minutes"}
                </CText>
              </View>
              <Spacer height={2} />
              <View
                style={[
                  globalStyles.justifyContentSpaceBetween,
                  {
                    gap: wp(3),
                    alignItems: "center",
                  },
                ]}
              >
                <CText font="semiBold" lineHeight={24} size={1.6}>
                  {"Current Ticket Serving"}
                </CText>

                <CText
                  color={colors.grey1}
                  font="medium"
                  lineHeight={27}
                  size={1.6}
                >
                  {"A015"}
                </CText>
              </View>
            </>
          ) : (
            <View
              style={[
                globalStyles.justifyContentSpaceBetween,
                {
                  gap: wp(3),
                  alignItems: "center",
                },
              ]}
            >
              <CText font="semiBold" lineHeight={24} size={1.6}>
                {"Completion Time:"}
              </CText>

              <CText
                color={colors.grey1}
                font="medium"
                lineHeight={27}
                size={1.6}
              >
                {"August 7, 2025 at 2:30 PM"}
              </CText>
            </View>
          )}
        </Pressable>
        <Spacer height={2} />
        {isCompleted == "false" && (
          <>
            <View
              style={[
                globalStyles.justifyContentSpaceBetween,
                {
                  alignItems: "center",
                  backgroundColor: colors.secondaryThemeColor,
                  padding: wp(4),

                  borderRadius: wp(3),
                },
              ]}
            >
              <CText
                color={colors.white}
                font="bold"
                lineHeight={24}
                size={1.6}
              >
                {"Approximate time"}
              </CText>
              <CText
                color={colors.white}
                font="bold"
                lineHeight={27}
                size={1.6}
              >
                {"2:40PM"}
              </CText>
            </View>
            <Spacer height={2} />
            <View
              style={[
                globalStyles.justifyContentSpaceBetween,
                {
                  alignItems: "center",
                  backgroundColor: colors.secondaryThemeColor,
                  padding: wp(4),

                  borderRadius: wp(3),
                },
              ]}
            >
              <CText
                color={colors.white}
                font="bold"
                lineHeight={24}
                size={1.6}
              >
                {"Current Number"}
              </CText>
              <CText
                color={colors.white}
                font="bold"
                lineHeight={27}
                size={1.6}
              >
                {"A010"}
              </CText>
            </View>
            <Spacer height={4} />
            <CText
              onPress={() => {
                setCancel(true);
              }}
              style={{ textAlign: "center" }}
              color={colors.primaryThemeColor}
              font="semiBold"
              lineHeight={20}
              size={2}
            >
              {"Cancel Ticket"}
            </CText>
          </>
        )}
        <Spacer height={5} />
      </MainWrapper>
      <AppModal
        colors={colors}
        title={"Are u sure want to cancel ticket"}
        variant="secondary"
        visible={cancel}
        onPressYes={() => {
          setCancel(false);
          setTimeout(() => {
            setShowModal(true);
            setTimeout(() => {
              setShowModal(false);
              setTimeout(() => {
                router.navigate({
                  pathname: "/appFlow/(userDrawer)/(userTabs)/tickets",
                });
              }, 200);
            }, 2000);
          }, 200);
        }}
        onPressNo={() => {
          setCancel(false);
        }}
      />
      <AppModal
        colors={colors}
        title={"Cancelled"}
        message={
          "Your ticket has been cancelled.\nYou have been removed from the queue"
        }
        visible={showModal}
        variant="primary"
      />
    </ParentWrapper>
  );
};

export default TicketDetails;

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
