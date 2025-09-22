import { AppModal, Header, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Switch,
  View,
} from "react-native";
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

const mockBankData = [
  {
    image: appImages.finance,
    title: "Financial Loan",
  },

  {
    image: appImages.finance,
    title: "ATM Card ",
  },
  {
    image: appImages.finance,
    title: "Account Opening",
  },
];
const BookTicket = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const [showModal, setShowModal] = useState(false);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();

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
        centerTitle={"Book ticket"}
      />
      <MainWrapper
        onButtonPress={() => {
          setShowModal(true);
        }}
        showButton
        buttonTitle="10 Point To book"
        colors={colors}
      >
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
            {"123 Main Street, Downtown\n• 2.5 km away"}
          </CText>
        </View>

        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={1.8}>
          {"Select Services"}
        </CText>
        <Spacer height={1} />
        <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={mockBankData}
          renderItem={({ item, index }) => (
            <View
              style={{
                flexDirection: "row",
                gap: wp(3),
                alignItems: "center",
                backgroundColor: colors.background,
                padding: wp(4),
                marginBottom: wp(3),
                borderRadius: wp(3),
                marginHorizontal: wp(0.5),
                shadowColor: "#00000066",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                elevation: 6,
              }}
            >
              <Image
                source={appImages.finance}
                style={{
                  height: responsiveHeight(2.8),
                  width: responsiveHeight(2.8),
                }}
              />
              <CText font="semiBold" lineHeight={27} size={1.8}>
                {item?.title}
              </CText>
            </View>
          )}
        />
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={1.8}>
          {"Ticket Review"}
        </CText>
        <Spacer height={1} />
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
              {"4 People Ahead"}
            </CText>
          </View>
          <Spacer height={2} />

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
        </Pressable>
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
          <View
            style={[
              globalStyles.justifyContentCenter,
              { flexDirection: "row", alignItems: "center", gap: wp(2) },
            ]}
          >
            <Image
              source={appImages.notificationIcon}
              style={{
                height: responsiveHeight(2.2),
                width: responsiveHeight(2.2),
              }}
            />
            <CText color={colors.textBlackColor} lineHeight={27} size={1.8}>
              {"Notify me when I'm next"}
            </CText>
          </View>
          <Switch
            trackColor={colors.primaryThemeColor}
            value={true}
            thumbColor={colors.white}
          />
        </View>
        <Spacer height={2} />
      </MainWrapper>
      <AppModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        colors={colors}
        title="Ticket Reserved Successfully"
        message={
          "Your ticket A032 has been booked for\nOrange Bank – Downtown. You are\ncurrently 3rd in line. We’ll notify you when\nit’s almost your turn."
        }
      />
    </ParentWrapper>
  );
};

export default BookTicket;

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
