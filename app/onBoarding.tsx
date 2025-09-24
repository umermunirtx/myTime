import { Button, Header, ParentWrapper } from "@/components";
import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation, useTheme } from "@/services";
import { userSurveySave } from "@/store/reducers/userDataSlice";
import { ImageBackground } from "expo-image";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import {
  Alert,
  BackHandler,
  FlatList,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useDispatch } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  transparent: string;
  white: string;
}

interface OnboardingItem {
  id: number;
  title: string;
  subheading: string;
  image: ImageSourcePropType;
}

const onboardingArray: OnboardingItem[] = [
  {
    id: 0,
    title: "Welcome to The My Time !",
    subheading:
      "Book your spot in queues ahead of time for banks, telecom, and more – all from your phone.",
    image: appImages.onboarding1,
  },
  {
    id: 1,
    title: "Reserve Your Spot – Instantly",
    subheading:
      "Whether you’re in a rush or planning ahead, book your queue ticket in seconds and track your turn live.",
    image: appImages.onboarding2,
  },
];

const OnBoarding = () => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const dispatch = useDispatch();
  const { colors, theme } = useTheme();
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );
  const [indicator, setIndicator] = useState<number>(0);
  const listRef = useRef<FlatList<OnboardingItem> | null>(null);

  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        Alert.alert("Confirm Exit", "Do you want to exit?", [
          {
            text: "Cancel",
            onPress: () => {},
            style: "cancel",
          },
          {
            text: "OK",
            onPress: () => BackHandler.exitApp(),
          },
        ]);
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );

      return () => backHandler.remove();
    }, [indicator])
  );

  const handleNextButton = useCallback(() => {
    if (indicator < onboardingArray.length - 1) {
      setIndicator((prev) => prev + 1);
      listRef.current?.scrollToIndex({
        animated: true,
        index: indicator + 1,
        viewPosition: 0.5,
      });
    } else {
      dispatch(userSurveySave(true));
      router.replace("/authFlow/languages");
    }
  }, [indicator, onboardingArray.length, dispatch, router, listRef]);

  const onScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const contentOffset = event.nativeEvent.contentOffset;
      const currentIndex = Math.round(contentOffset.x / windowWidth);
      setIndicator(currentIndex);
    },
    [windowWidth, setIndicator]
  );

  return (
    <ParentWrapper colors={colors}>
      <Header
        hideHeader={true}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={theme == "dark" ? false : true}
      />

      {indicator == 0 && (
        <Text
          onPress={() => {
            setIndicator(1);
            dispatch(userSurveySave(true));
            router.replace("/authFlow/languages");
          }}
          style={styles.skip}
        >
          Skip
        </Text>
      )}

      <FlatList
        ref={listRef}
        horizontal
        pagingEnabled
        data={onboardingArray}
        keyExtractor={(item) => item.id.toString()}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onScrollEnd}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={{ width: windowWidth }}>
            <ImageBackground
              source={item.image}
              contentFit="cover"
              style={styles.imageBackgroundStyle}
            >
              <ImageBackground
                source={appImages?.opacityFrame}
                contentFit="cover"
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.overlayContent}>
                <Text style={styles.heading}>{item.title}</Text>
                <Text style={styles.subheading}>{item.subheading}</Text>
              </View>
            </ImageBackground>
          </View>
        )}
      />

      <Button
        changeMainContainerStyle={{ marginHorizontal: wp(4) }}
        colors={colors}
        absolutePosition={true}
        // showBorder={true}
        onPress={handleNextButton}
      >
        {"NEXT"}
      </Button>

      <View style={styles.dotContainer}>
        {onboardingArray.map((item, index) => (
          <View
            key={index}
            style={[
              styles.dotComponentStyle,
              {
                backgroundColor:
                  indicator == index ? colors.primaryThemeColor : colors.white,
                width: indicator == index ? wp(12) : wp(2),
              },
            ]}
          />
        ))}
      </View>
    </ParentWrapper>
  );
};

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number
) =>
  StyleSheet.create({
    wrapper: {
      // flexGrow:1,
    },
    imageBackgroundStyle: {
      width: "100%",
      height: "100%",
      justifyContent: "flex-end",
      paddingBottom: wp(45),

      // alignSelf: "center",
    },
    overlayContent: {
      rowGap: wp(3),
    },
    heading: {
      textAlign: "center",
      fontSize: responsiveFontSize(3.3),
      fontFamily: FontFamily.appBold,
      color: colors.white,
      paddingHorizontal: wp(4),
    },
    subheading: {
      textAlign: "center",
      fontSize: responsiveFontSize(2.2),
      fontFamily: FontFamily.appMedium,
      color: colors.white,
      paddingHorizontal: wp(4),
      lineHeight: wp(6),
    },
    button: {
      backgroundColor: colors.primaryThemeColor,
      paddingVertical: hp(1.8),
      paddingHorizontal: wp(15),
      borderRadius: wp(6),
      alignSelf: "center",
    },
    buttonText: {
      color: colors.white,
      fontSize: responsiveFontSize(2),
      fontFamily: FontFamily.appBold,
      textAlign: "center",
    },
    dotContainer: {
      flexDirection: "row", // Align dots horizontally
      justifyContent: "center", // Center the dots in the container
      alignItems: "center", // Align dots vertically centered
      position: "absolute",
      bottom: wp(35),
      width: "100%",
    },
    skip: {
      position: "absolute",
      top: wp(10),
      right: wp(6),
      fontFamily: FontFamily.appSemiBold,
      fontSize: responsiveFontSize(2),
      color: colors.white,
      zIndex: 1,
    },
    dotComponentStyle: {
      width: wp(2),
      height: wp(2),
      borderRadius: wp(1),
      justifyContent: "center",
      alignItems: "center",
      marginHorizontal: wp(1),
    },
  });

export default OnBoarding;
