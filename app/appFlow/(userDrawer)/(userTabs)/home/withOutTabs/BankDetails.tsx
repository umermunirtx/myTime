import { Header, MainWrapper, ParentWrapper } from "@/components";
import BankCard, { BankCardItem } from "@/components/bankCard";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, ImageBackground, StyleSheet } from "react-native";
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
const mockBankData: BankCardItem[] = [
  {
    image: appImages.bank,
    title: "Orange bank-Men",
    distance: "10 km away",
    status: "Queue : 3 Ahead ",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Orange bank-Men",
    distance: "10 km away",
    status: "Queue : 3 Ahead ",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Orange bank-Men",
    distance: "10 km away",
    status: "Queue : 3 Ahead ",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Orange bank-Men",
    distance: "10 km away",
    status: "Queue : 3 Ahead ",
    isFavorite: true,
  },
  {
    image: appImages.bank,
    title: "Orange bank-Men",
    distance: "10 km away",
    status: "Queue : 3 Ahead ",
    isFavorite: true,
  },
];
const BankDetails = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [favoritesData, setFavoritesData] =
    useState<BankCardItem[]>(mockBankData);
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  const handleFavoriteToggle = (toggledIndex: number) => {
    setFavoritesData((prevData) =>
      prevData.map((item, index) =>
        index === toggledIndex
          ? { ...item, isFavorite: !item.isFavorite }
          : item
      )
    );
  };
  return (
    <ParentWrapper colors={colors}>
      <ImageBackground
        resizeMode="cover"
        source={appImages.bankBackground}
        style={{ height: hp(25), width: wp(100) }}
      >
        <Header
          hideHeader={false}
          inVisibleHeader={false}
          colors={colors}
          statusBarBackgroundColor={colors.transparent}
          barStyleWhiteColor={false}
          changeHeaderView={{ backgroundColor: colors.transparent }}
          backIcon={true}
          leftIcons={true}
          backIconStyle={{ tintColor: colors.white }}
        />
      </ImageBackground>
      <MainWrapper colors={colors}>
        <CText
          onPress={() =>
            router.navigate({
              pathname:
                "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/BranchesFilter",
            })
          }
          size={2.2}
          lineHeight={24}
          font="semiBold"
        >
          {"Bank Name"}
        </CText>
        <Spacer height={2} />
        <CText size={2} lineHeight={24} font="medium">
          {
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam porta eros non urna congue,"
          }
        </CText>
        <Spacer height={2} />
        <CText size={2.2} lineHeight={24} font="semiBold">
          {"Branches"}
        </CText>
        <Spacer height={1} />
        <FlatList
          data={mockBankData}
          renderItem={({ item, index }) => (
            <BankCard
              onPress={() => {
                router.navigate({
                  pathname:
                    "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/branchDetails",
                    params: {
                      favourite: item.isFavorite ? "true" : "false",
                      title: item.title,
                    },
                });
              }}
              item={item}
              onFavoritePress={() => handleFavoriteToggle(index)}
            />
          )}
          keyExtractor={(item, index) => `fav-${index}-${item.title}`}
          contentContainerStyle={styles.listContainer}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default BankDetails;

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
