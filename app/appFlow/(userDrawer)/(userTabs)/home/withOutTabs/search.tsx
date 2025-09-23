import { Header, MainWrapper, ParentWrapper } from "@/components";
import BankCard, { BankCardItem } from "@/components/bankCard";
import InputField from "@/components/inputField";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet } from "react-native";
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
    isFavorite: false,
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
const Search = () => {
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
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        backIcon={true}
        leftIcons={true}
        centerIcons={true}
        centerTitle={"Search"}
        rightIconSource={appImages.filter}
        rightIconStyle={styles.filterIcon}
        rightIcons
        onPressRightIcon={() => {
          router.navigate({
            pathname:
              "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/filter",
          });
        }}
      />
      <MainWrapper colors={colors}>
        <InputField
          colors={colors}
          placeholder="Search"
          leftIcon={appImages.magnify}
        />
        <Spacer height={2} />
        <FlatList
          data={favoritesData}
          renderItem={({ item, index }) => (
            <BankCard
              onPress={() => {
                router.navigate({
                  pathname:
                    "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/branchDetails",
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

export default Search;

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
    filterIcon: {
      width: wp(6),
      height: wp(6),
    },
  });
