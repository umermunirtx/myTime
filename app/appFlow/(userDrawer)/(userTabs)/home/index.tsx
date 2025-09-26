import { Header, MainWrapper, ParentWrapper } from "@/components";
import BankCard, { BankCardItem } from "@/components/bankCard";
import CText from "@/components/CText";
import InputField from "@/components/inputField";
import Spacer from "@/components/spacer";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { FlatList, Image, Pressable, StyleSheet, View } from "react-native";
import { responsiveHeight } from "react-native-responsive-dimensions";
import { useDispatch } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  white?: string;
  transparent?: string;
}

const mockBankData: BankCardItem[] = [
  {
    image: appImages.bank,
    title: "Orange Bank",
    distance: "5 km away",
    status: "Open Now",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Orange Bank Men",
    distance: "8 km away",
    status: "Closed",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Orange Bank",
    distance: "12 km away",
    status: "Open Now",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Ornage Bank Men",
    distance: "15 km away",
    status: "Open Now",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Ornage Bank",
    distance: "20 km away",
    status: "Closing Soon",
    isFavorite: true,
  },
];

const mockData = [
  {
    image: appImages.bank,
    title: "Banks",
    onPress: () => {
      router.navigate(
        "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/Banks"
      );
    },
  },
  {
    image: appImages.telecom,
    title: "Telecom",
    onPress: () => {
      // router.navigate(
      //   "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/Banks"
      // );
    },
  },
  {
    image: appImages.govt,
    title: "Govt",
    onPress: () => {
      // router.navigate(
      //   "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/Banks"
      // );
    },
  },
  {
    image: appImages.hospital,
    title: "Hospital",
    onPress: () => {
      // router.navigate(
      //   "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/Banks"
      // );
    },
  },
];

const Home = () => {
  const dispatch = useDispatch();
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
    <ParentWrapper backgroundColor={colors.primaryThemeColor} colors={colors}>
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={true}
        backIcon={false}
        userProfile={true}
        rightIcons={true}
        notificationIcon={true}
        changeHeaderView={{ backgroundColor: colors.primaryThemeColor }}
        rightIconSource={appImages.notificationIcon}
        rightIconStyle={styles.rightIcon}
        onPressRightIcon={() => {
          router.navigate(
            "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/notification"
          );
        }}
      />
      <Spacer height={2} />
      <MainWrapper border={false} colors={colors} showButton={false}>
        <Spacer height={2} />
        <InputField
    
          isEditable={false}
          colors={colors}
          placeholder="Search"
          leftIcon={appImages.magnify}
          
          onPressInputField={() => {
            router.navigate(
              "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/search"
            );
          }}
        />
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={30} size={2.5}>
          {"Services"}
        </CText>
        <Spacer height={2} />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={mockData}
          renderItem={({ item }) => (
            <Pressable onPress={item.onPress} style={styles.servicePressable}>
              <Image source={item.image} style={styles.serviceImage} />
              <Spacer height={1} />
              <CText
                style={styles.serviceText}
                font="medium"
                lineHeight={27}
                size={2.2}
              >
                {item.title}
              </CText>
            </Pressable>
          )}
        />
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={30} size={2.5}>
          {"Upcoming Ticket"}
        </CText>
        <Spacer height={2} />
        <Pressable style={styles.ticketContainer}>
          <View
            style={[globalStyles.justifyContentSpaceBetween, styles.ticketRow]}
          >
            <View
              style={[
                globalStyles.justifyContentSpaceBetween,
                styles.ticketRow,
              ]}
            >
              <View style={styles.ticketIconWrapper}>
                <Image source={appImages.myTickets} style={styles.smallIcon} />
              </View>
              <CText font="semiBold" lineHeight={24} size={2.2}>
                {"A032"}
              </CText>
            </View>
          </View>
          <Spacer height={2} />
          <View style={styles.infoRow}>
            <Image source={appImages.bankIcon} style={styles.smallIcon} />
            <CText font="semiBold" lineHeight={24} size={2.2}>
              {"Orange Bank – Downtown"}
            </CText>
          </View>
          <Spacer height={2} />
          <View style={styles.infoRow}>
            <Image source={appImages.location} style={styles.smallIcon} />
            <CText font="semiBold" lineHeight={24} size={2}>
              {"123 Main Street, Downtown • 2.5 km\naway"}
            </CText>
          </View>
          <Spacer height={2} />
          <View style={styles.infoRow}>
            <Image source={appImages.clock} style={styles.smallIcon} />
            <CText font="medium" lineHeight={24} size={2}>
              {"Today , 2: 40 PM"}
            </CText>
          </View>
          <Spacer height={2} />
          <View style={styles.infoRow}>
            <Image source={appImages.people} style={styles.smallIcon} />
            <CText font="semiBold" lineHeight={24} size={2}>
              {"4 People Ahead"}
            </CText>
          </View>
        </Pressable>
         <Spacer height={1} />
        <CText font="semiBold" lineHeight={30} size={2.5}>
          {"Nearby Branches"}
        </CText>
        <Spacer height={2} />
        <FlatList
          data={mockBankData}
          renderItem={({ item, index }) => (
            <BankCard
              onPress={() => {
                router.navigate({
                  pathname:
                    "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/branchDetails",
                });
              }}
              item={item}
              onFavoritePress={() => {
                // handleFavoriteToggle(index)
              }}
            />
          )}
          keyExtractor={(item, index) => `fav-${index}-${item.title}`}
          contentContainerStyle={styles.listContainer}
        />
        <Spacer height={2} />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default Home;

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number
) =>
  StyleSheet.create({
    rightIcon: {
      width: wp(6),
      height: wp(6),
      tintColor: colors.white,
    },
    servicePressable: {
      alignItems: "center",
    },
    serviceImage: {
      marginRight: wp(3),
      height: responsiveHeight(10),
      width: responsiveHeight(10),
    },
    serviceText: {
      marginRight: wp(3),
    },
    ticketContainer: {
      backgroundColor: "#CBAF7E4D",
      borderRadius: wp(3),
      overflow: "hidden",
      marginBottom: wp(3),
      padding: wp(4),
      // shadowColor: "#CBAF7E4D",
      // shadowOffset: { width: 0, height: 2 },
      // shadowOpacity: 0.25,
      // shadowRadius: 3.84,
      // elevation: 1,
    },
    ticketRow: {
      gap: wp(3),
      alignItems: "center",
    },
    ticketIconWrapper: {
      backgroundColor: "#77624C4D",
      padding: wp(2),
      borderRadius: wp(3),
    },
    smallIcon: {
      height: responsiveHeight(2.5),
      width: responsiveHeight(2.5),
    },
    infoRow: {
      flexDirection: "row",
      gap: wp(3),
      alignItems: "center",
    },
    listContainer: {
      paddingBottom: wp(2),
    },
  });
