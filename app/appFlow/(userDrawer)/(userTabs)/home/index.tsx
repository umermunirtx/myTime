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
}
const mockBankData: BankCardItem[] = [
  {
    image: appImages.bank,
    title: "Central Bank",
    distance: "5 km away",
    status: "Open Now",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Community Credit",
    distance: "8 km away",
    status: "Closed",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "First National",
    distance: "12 km away",
    status: "Open Now",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Global Finance",
    distance: "15 km away",
    status: "Open Now",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Secure Trust Bank",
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
      router.navigate(
        "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/Banks"
      );
    },
  },
  {
    image: appImages.govt,
    title: "Govt",
    onPress: () => {
      router.navigate(
        "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/Banks"
      );
    },
  },
  {
    image: appImages.hospital,
    title: "Hospital",
    onPress: () => {
      router.navigate(
        "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/Banks"
      );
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
          renderItem={({ item, index }) => (
            <Pressable onPress={item.onPress} style={{ alignItems: "center" }}>
              <Image
                source={item.image}
                style={{
                  marginRight: wp(3),
                  height: responsiveHeight(10),
                  width: responsiveHeight(10),
                }}
              />
              <Spacer height={1} />
              <CText
                style={{ marginRight: wp(3) }}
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
        <Pressable
          style={[
            {
              backgroundColor: "#CBAF7E4D",
              borderRadius: wp(3),
              marginBottom: wp(3),
              padding: wp(4),
              shadowColor: "#CBAF7E4D",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 1,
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

              <CText font="semiBold" lineHeight={24} size={2.2}>
                {"A032"}
              </CText>
            </View>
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
            <CText font="semiBold" lineHeight={24} size={2.2}>
              {"Orange Bank – Downtown"}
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
            <CText font="semiBold" lineHeight={24} size={2}>
              {"123 Main Street, Downtown • 2.5 km\naway"}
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
            <CText font="medium" lineHeight={24} size={2}>
              {"Today , 2: 40 PM"}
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
            <CText font="semiBold" lineHeight={24} size={2}>
              {"4 People Ahead"}
            </CText>
          </View>
        </Pressable>
        <CText font="semiBold" lineHeight={30} size={2}>
          {"Nearby Branches"}
        </CText>
        <Spacer height={2} />
        <FlatList
          data={mockBankData}
          renderItem={({ item, index }) => (
            <BankCard
              item={item}
              onFavoritePress={() => {
                // handleFavoriteToggle(index);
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
  });
