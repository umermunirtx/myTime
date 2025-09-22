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
    title: "Orange bank",
    distance: "5 km away",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    isFavorite: false,
    status: "open",
    varient: "secondary",
    branches: "10 Branches",
  },
  {
    image: appImages.bank,
    title: "Orange bank",
    distance: "5 km away",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    isFavorite: false,
    status: "open",

    branches: "10 Branches",
  },
  {
    image: appImages.bank,
    title: "Orange bank",
    distance: "5 km away",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    isFavorite: false,
    status: "open",

    branches: "10 Branches",
  },
  {
    image: appImages.bank,
    title: "Orange bank",
    distance: "5 km away",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    isFavorite: false,
    status: "open",

    branches: "10 Branches",
  },
  {
    image: appImages.bank,
    title: "Orange bank",
    distance: "5 km away",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    isFavorite: false,
    status: "open",

    branches: "10 Branches",
  },
];
const Banks = () => {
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
        centerTitle={"Banks"}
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
                  pathname: "/appFlow/home/withOutTabs/BankDetails",
                });
              }}
              varient="secondary"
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

export default Banks;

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
