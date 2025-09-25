import { Header, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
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

const settingArray = [
  {
    id: 1,
    title: "English",
  },
  {
    id: 2,
    title: "French",
  },
  {
    id: 3,
    title: "Dummy",
  },
];

const languages = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [selectedLanguage, setSelectedLanguage] = useState<number>(
    settingArray[0].id
  );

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
        inVisibleHeader={true}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={false}
        backIcon={true}
      />
      <MainWrapper
        showButton
        buttonTitle="NEXT"
        onButtonPress={() => {
          router.replace("/authFlow/signin");
        }}
        colors={colors}
      >
        <View style={{}}>
          <CText size={3} font="extraBold" lineHeight={36}>
            {"Select Language"}
          </CText>
          <Spacer height={1} />
          <CText size={2} font="bold" lineHeight={24}>
            {
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vitae mattis enim"
            }
          </CText>
          <Spacer height={2} />
        </View>

        <View style={[styles.spaceBeweenInputs]}>
          <FlatList
            data={settingArray}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setSelectedLanguage(item.id)}
              >
                <View
                  style={[
                    styles.itemContainer,
                    {
                      backgroundColor: "#DDD1C699",
                    },
                  ]}
                >
                  <CText>{item.title}</CText>
                  <View
                    style={{
                      height: wp(5),
                      width: wp(5),
                      borderRadius: wp(2.5),
                      alignItems: "center",
                      justifyContent: "center",
                      borderWidth: wp(0.2),
                      borderColor: colors.primaryThemeColor,
                    }}
                  >
                    {selectedLanguage === item.id && (
                      <View
                        style={{
                          height: wp(3),
                          width: wp(3),
                          borderRadius: wp(3),
                          backgroundColor: colors.primaryThemeColor,
                        }}
                      />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            )}
            keyExtractor={(item, index) => index?.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              marginTop: wp(4),
              marginBottom: wp(20),
            }}
          />
        </View>
      </MainWrapper>
    </ParentWrapper>
  );
};

export default languages;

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
