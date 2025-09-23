import { Header, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { FlatList, Image, StyleSheet, View } from "react-native";
import {
  responsiveFontSize,
  responsiveHeight,
} from "react-native-responsive-dimensions";
import { useDispatch, useSelector } from "react-redux";

const mockBankData: BankCardItem[] = [
  {
    image: appImages.branch,
    title: "Bank Branch Name",
    status: "Account Opening",
    date: "25-05-2025",
    credits: "-2 Credits",
  },
  {
    image: appImages.branch,
    title: "Bank Branch Name",
    status: "Account Opening",
    date: "25-05-2025",
    credits: "-2 Credits",
  },
  {
    image: appImages.branch,
    title: "Bank Branch Name",
    status: "Account Opening",
    date: "25-05-2025",
    credits: "-2 Credits",
  },
  {
    image: appImages.branch,
    title: "Bank Branch Name",
    status: "Account Opening",
    date: "25-05-2025",
    credits: "-2 Credits",
  },
];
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

const Wallet = () => {
  const dispatch = useDispatch();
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
        leftIcons={false}
        centerIcons
        centerTitle={"            Wallet"}
        rightText="Buy Credits"
        rightTextStyle={styles.rightHeader}
        rightIcons
        onPressRightText={() => {
          router.navigate({
            pathname:
              "/appFlow/(userDrawer)/(userTabs)/wallet/withOutTabs/buyCredits",
          });
        }}
      />
      <MainWrapper colors={colors}>
        <View
          style={[
            globalStyles.justifyContentSpaceBetween,
            {
              alignItems: "center",
              backgroundColor: colors.secondaryThemeColor,
              padding: wp(5),
              paddingVertical: wp(6),
              borderRadius: wp(3),
            },
          ]}
        >
          <View>
            <CText font="semiBold" lineHeight={27} size={2.2}>
              {"Current Balance"}
            </CText>
            <Spacer height={0.5} />
            <CText font="semiBold" lineHeight={27} size={2.7}>
              {"40 Credits"}
            </CText>
          </View>

          <Image
            source={appImages.coins}
            style={{
              height: responsiveHeight(6.0),
              width: responsiveHeight(6.0),
            }}
          />
        </View>
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={2.2}>
          {"Credits Usage"}
        </CText>
        <Spacer height={2} />
        <FlatList
          data={mockBankData}
          renderItem={({ item, index }) => (
            <View
              style={[
                globalStyles.justifyContentSpaceBetween,
                {
                  alignItems: "center",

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
                  borderRadius: wp(3),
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
                <Image
                  source={item?.image}
                  style={{
                    height: responsiveHeight(8.5),
                    width: responsiveHeight(8.5),
                  }}
                />
                <View>
                  <CText font="semiBold" lineHeight={24} size={2.2}>
                    {item?.title}
                  </CText>
                  <CText
                    color={colors.grey}
                    font="semiBold"
                    lineHeight={24}
                    size={2}
                  >
                    {item?.status}
                  </CText>
                  <CText
                    color={colors.grey}
                    font="semiBold"
                    lineHeight={24}
                    size={2}
                  >
                    {item?.date}
                  </CText>
                </View>
              </View>
              <CText
                color={colors.primaryThemeColor}
                font="bold"
                lineHeight={27}
                size={2.2}
                style={{ alignSelf: "flex-end" }}
              >
                {item?.credits}
              </CText>
            </View>
          )}
          keyExtractor={(item, index) => `fav-${index}-${item.title}`}
          contentContainerStyle={styles.listContainer}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default Wallet;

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
    rightHeader: {
      fontFamily: FontFamily.appSemiBold,
      fontSize: responsiveFontSize(2),
      color: colors.primaryThemeColor,
    },
  });
