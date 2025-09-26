import { Header, MainWrapper, ParentWrapper } from "@/components";
import Button from "@/components/button";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { router, useLocalSearchParams } from "expo-router";
import {
  FlatList,
  Image,
  Linking,
  Pressable,
  StyleSheet,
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
interface hours {
  day: string;
  time: string;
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

const hours: hours[] = [
  {
    day: "Sunday",
    time: "08: 30 AM- 03:00 PM",
  },

  {
    day: "Monday",
    time: "08: 30 AM- 03:00 PM",
  },
  {
    day: "Tuesday",
    time: "08: 30 AM- 03:00 PM",
  },
  {
    day: "Wednesday",
    time: "08: 30 AM- 03:00 PM",
  },
  {
    day: "Thursday",
    time: "08: 30 AM- 03:00 PM",
  },
  {
    day: "Friday",
    time: "08: 30 AM- 03:00 PM",
  },
  {
    day: "Saturday",
    time: "08: 30 AM- 03:00 PM",
  },
];
const BranchDetails = () => {
  const dispatch = useDispatch();
  const { favourite, title } = useLocalSearchParams();
  const userInfo = useSelector((state: any) => state.userData);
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
        centerTitle={"Branch Detail"}
        
      />
      <MainWrapper colors={colors}>
        <View style={globalStyles.justifyContentSpaceBetween}>
        <CText font="bold" lineHeight={27} size={2.2}>
          {title}
        </CText>
        {/* {favourite === "true" ? (
          <Image source={appImages.heartFill} style={styles.heartIcon} />
        ) : ( */}
          <Image source={appImages.heart} style={styles.heartIcon} />
        {/* )} */}
        </View>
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
              alignSelf: "flex-start",
            }}
          />

          <CText color={colors.grey} font="semiBold" lineHeight={24} size={2.2}>
            {"123 Main Street, Downtown • \n2.5 kmaway"}
          </CText>
        </View>
        <Spacer height={2} />
        <Pressable
          onPress={() => {
            Linking.openURL(
              "https://www.google.com/maps/dir/?api=1&destination=123+Main+Street,+Downtown"
            );
          }}
        >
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
        </Pressable>
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={2.2}>
          {"Services"}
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
              <CText font="semiBold" lineHeight={27} size={2.2}>
                {item?.title}
              </CText>
            </View>
          )}
        />
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={2.7}>
          {"Working Hours"}
        </CText>
        <Spacer height={2} />
        <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={hours}
          renderItem={({ item, index }) => (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: wp(3),
                alignItems: "center",
                backgroundColor: colors.background,
              }}
            >
              <CText font="semiBold" lineHeight={24} size={2.5}>
                {item?.day}
              </CText>
              <CText
                font="medium"
                color={colors.grey1}
                lineHeight={27}
                size={2.5}
              >
                {item?.time}
              </CText>
            </View>
          )}
        />
      </MainWrapper>
      <View
        style={[
          globalStyles.justifyContentSpaceBetween,
          { marginHorizontal: wp(4) },
        ]}
      >
        <Button
          onPress={() => {
            router.navigate({
              pathname:
                "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/BookTicket",
              params: { later: "false" },
            });
          }}
          changeMainContainerStyle={{ width: wp(45) }}
          colors={colors}
        >
          BOOK FOR NOW
        </Button>
        <Button
          lablelStyle={{ color: colors.textBlackColor }}
          changeContainerStyle={{ backgroundColor: colors.secondaryThemeColor }}
          changeMainContainerStyle={{
            width: wp(45),
          }}
          colors={colors}
          onPress={() => {
            router.navigate({
              pathname:
                "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/BookTicket",
              params: { later: "true" },
            });
          }}
        >
          BOOK FOR LATER
        </Button>
      </View>
    </ParentWrapper>
  );
};

export default BranchDetails;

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
    heartIcon: {
      width: wp(5),
      height: wp(5),
      resizeMode: "contain",
    },
  });
