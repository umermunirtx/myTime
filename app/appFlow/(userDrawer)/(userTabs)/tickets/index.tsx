import { Header, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, View } from "react-native";
import {
  responsiveFontSize,
  responsiveHeight,
} from "react-native-responsive-dimensions";
import { useDispatch, useSelector } from "react-redux";

// Define the missing type for mock data
interface BankCardItem {
  ticketNumber: string;
  title: string;
  time: string;
  dateTime: string;
  address: string;
  people: string;
  credits?: string; // Added credits as it was used in the component
}

const mockBankData: BankCardItem[] = [
  {
    ticketNumber: "A032",
    title: "Orange Bank – Downtown",
    time: "2:40pm",
    dateTime: "Today , 2: 40 PM",
    address: "123 Main Street, Downtown • 2.5 km away",
    people: "4 People Ahead",
    credits: "5",
  },
  {
    ticketNumber: "A032",
    title: "Orange Bank – Downtown",
    time: "2:40pm",
    dateTime: "Today , 2: 40 PM",
    address: "123 Main Street, Downtown • 2.5 km away",
    people: "4 People Ahead",
    credits: "5",
  },
  {
    ticketNumber: "A032",
    title: "Orange Bank – Downtown",
    time: "2:40pm",
    dateTime: "Today , 2: 40 PM",
    address: "123 Main Street, Downtown • 2.5 km away",
    people: "4 People Ahead",
    credits: "5",
  },
  {
    ticketNumber: "A032",
    title: "Orange Bank – Downtown",
    time: "2:40pm",
    dateTime: "Today , 2: 40 PM",
    address: "123 Main Street, Downtown • 2.5 km away",
    people: "4 People Ahead",
    credits: "5",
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
  secondaryThemeColor?: string; // Added for safety
}

const index = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<string>("1");
  // Use useMemo to prevent re-creating styles on every render
  const styles = useMemo(
    () => createStyles(colors, windowWidth, windowHeight, isPortrait, wp, hp),
    [colors, windowWidth, windowHeight, isPortrait, wp, hp]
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
        centerTitle={"My Tickets"}
      />
      <MainWrapper colors={colors}>
        <View style={globalStyles.justifyContentSpaceBetween}>
          <Pressable
            onPress={() => {
              setActiveTab("1");
            }}
            style={{
              width: wp(44),
              backgroundColor:
                activeTab == "1" ? colors.primaryThemeColor : colors.white,
              alignItems: "center",
              justifyContent: "center",
              padding: wp(2),
              borderRadius: wp(3),
              shadowColor: "#00000066",
              elevation: 5,
              margin: wp(0.3),
            }}
          >
            <CText
              color={activeTab == "1" ? colors.white : colors.textBlackColor}
              font="semiBold"
              lineHeight={24}
              size={1.6}
            >
              Active Tickets
            </CText>
          </Pressable>
          <Pressable
            onPress={() => {
              setActiveTab("2");
            }}
            style={{
              width: wp(44),
              backgroundColor:
                activeTab == "2" ? colors.primaryThemeColor : colors.white,
              alignItems: "center",
              justifyContent: "center",
              padding: wp(2),
              borderRadius: wp(3),
              shadowColor: "#00000066",
              elevation: 4,
              margin: wp(0.2),
            }}
          >
            <CText
              color={activeTab == "2" ? colors.white : colors.textBlackColor}
              font="semiBold"
              lineHeight={24}
              size={1.6}
            >
              Past Tickets
            </CText>
          </Pressable>
        </View>
        <Spacer height={2} />
        <FlatList
          data={mockBankData}
          renderItem={({ item, index }) => (
            <Pressable
              onPress={() => {
                router.navigate({
                  pathname:
                    "/appFlow/(userDrawer)/(userTabs)/tickets/withOutTabs/ticketDetails",
                  params: { isCompleted: activeTab == "1" ? "false" : "true" },
                });
              }}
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
                <View
                  style={[
                    globalStyles.justifyContentSpaceBetween,
                    {
                      gap: wp(3),
                      alignItems: "center",
                    },
                  ]}
                >
                  <View
                    style={{
                      backgroundColor: "#77624C4D",
                      padding: wp(2),
                      borderRadius: wp(3),
                    }}
                  >
                    <Image
                      source={appImages.myTickets}
                      style={{
                        height: responsiveHeight(2.5),
                        width: responsiveHeight(2.5),
                      }}
                    />
                  </View>

                  <CText font="semiBold" lineHeight={24} size={1.8}>
                    {item?.ticketNumber}
                  </CText>
                </View>

                {activeTab == "1" ? (
                  <View
                    style={{
                      backgroundColor: colors.secondaryThemeColor,
                      padding: wp(2),
                      borderRadius: wp(3),
                    }}
                  >
                    <CText
                      color={colors.primaryThemeColor}
                      font="semiBold"
                      lineHeight={24}
                      size={1.6}
                    >
                      {item?.time}
                    </CText>
                  </View>
                ) : (
                  <CText
                    color={colors.primaryThemeColor}
                    font="semiBold"
                    lineHeight={24}
                    size={1.6}
                  >
                    {"Completed"}
                  </CText>
                )}
              </View>
              <Spacer height={2} />
              <View
                style={{
                  flexDirection: "row",
                  gap: wp(3),
                  alignItems: "center",
                }}
              >
                <Image
                  source={appImages.bankIcon}
                  style={{
                    height: responsiveHeight(2.5),
                    width: responsiveHeight(2.5),
                  }}
                />
                <CText
                  color={colors.grey}
                  font="semiBold"
                  lineHeight={24}
                  size={1.8}
                >
                  {item?.title}
                </CText>
              </View>
              <Spacer height={2} />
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
                <CText
                  color={colors.grey}
                  font="semiBold"
                  lineHeight={24}
                  size={1.8}
                >
                  {item?.address}
                </CText>
              </View>
              <Spacer height={2} />
              <View
                style={{
                  flexDirection: "row",
                  gap: wp(3),
                  alignItems: "center",
                }}
              >
                <Image
                  source={appImages.clock}
                  style={{
                    height: responsiveHeight(2.5),
                    width: responsiveHeight(2.5),
                  }}
                />
                <CText
                  color={colors.grey}
                  font="semiBold"
                  lineHeight={24}
                  size={1.8}
                >
                  {item?.dateTime}
                </CText>
              </View>
              <Spacer height={2} />
              <View
                style={{
                  flexDirection: "row",
                  gap: wp(3),
                  alignItems: "center",
                }}
              >
                <Image
                  source={appImages.people}
                  style={{
                    height: responsiveHeight(2.5),
                    width: responsiveHeight(2.5),
                  }}
                />
                <CText
                  color={colors.grey}
                  font="semiBold"
                  lineHeight={24}
                  size={1.8}
                >
                  {item?.people}
                </CText>
              </View>
            </Pressable>
          )}
          keyExtractor={(item, index) => `fav-${index}-${item.title}`}
          contentContainerStyle={styles.listContainer}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default index;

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
