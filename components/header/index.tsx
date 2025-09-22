import { FontFamily } from "@/constants/Fonts";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { memo } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { appImages, useOrientation } from "../../services";

interface ThemeColors {
  white: string;
  transparent: string;
  dark: string;
  grey: string;
  redColor: string;
  offWhite: string;
}

interface HeaderProps {
  changeHeaderView?: object;
  hideHeader?: boolean;
  inVisibleHeader?: boolean;
  extraMarginAtTop?: number;
  extraMarginAtBottom?: number;
  colors: ThemeColors;
  barStyleWhiteColor?: boolean;
  statusBarBackgroundColor?: string;
  leftIcons?: boolean;
  spaceOnLeftSideWhenNoIcons?: number;
  backIcon?: boolean;
  userProfile?: boolean;
  centerIcons?: boolean;
  centerTitle?: string;
  rightIcons?: boolean;
  notificationIcon?: boolean;
  OnPressNotificationIcon?: () => void;
  spaceOnRightSideWhenNoIcons?: number;
  absoluteHeader?: boolean;
  reverseAllHeaderColor?: string;
  threeDotsIcon?: boolean;
  onPressThreeDots?: () => void;
  shareIcon?: boolean;
  onPressShare?: () => void;
  downloadIcon?: boolean;
  settingIcon?: boolean;
  onPressSetting?: () => void;
  showWelcomeBack?: boolean;
  backIconStyle?: object;
}

const Header: React.FC<HeaderProps> = (props) => {
  const {
    changeHeaderView,
    hideHeader,
    extraMarginAtTop,
    extraMarginAtBottom,
    colors,
    barStyleWhiteColor,
    statusBarBackgroundColor,
    leftIcons,
    spaceOnLeftSideWhenNoIcons,
    inVisibleHeader,
    backIcon,
    userProfile,
    centerIcons,
    centerTitle,
    rightIcons,
    spaceOnRightSideWhenNoIcons,
    notificationIcon,
    OnPressNotificationIcon,
    absoluteHeader,
    reverseAllHeaderColor,
    threeDotsIcon,
    onPressThreeDots,
    shareIcon,
    onPressShare,
    downloadIcon,
    settingIcon,
    onPressSetting,
    showWelcomeBack,
    backIconStyle,
  } = props;
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  // closing the drawer after opening it and coming back from the screen
  // useFocusEffect(
  //   useCallback(() => {
  //     setTimeout(() => {
  //       navigation.dispatch(DrawerActions?.closeDrawer());
  //     }, 400);
  //   }, [navigation])
  // );

  // made it call on somehting to open the drawer
  // navigation.dispatch(DrawerActions.openDrawer())
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp,
    reverseAllHeaderColor
  );

  return (
    <View
      style={[
        styles.headerMainView,
        {
          backgroundColor: hideHeader
            ? colors.transparent
            : absoluteHeader
            ? colors.transparent
            : colors.background,
          minHeight: hideHeader ? 0 : wp(14),
          marginTop: hideHeader
            ? 0
            : extraMarginAtTop
            ? wp(extraMarginAtTop + insets.top)
            : insets.top + 10,
          marginBottom: extraMarginAtBottom ? wp(extraMarginAtBottom) : 0,
          position: absoluteHeader ? "absolute" : "relative",
          top: absoluteHeader ? 0 : 0,
          left: absoluteHeader ? 0 : 0,
          right: absoluteHeader ? 0 : 0,
          zIndex: absoluteHeader ? 1000 : 0,
        },
        changeHeaderView,
      ]}
    >
      <StatusBar
        barStyle={barStyleWhiteColor ? "light-content" : "dark-content"}
        translucent={true}
        backgroundColor={statusBarBackgroundColor || colors.white}
      />
      {!hideHeader && leftIcons && !inVisibleHeader ? (
        <View style={styles.flexView}>
          {backIcon && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                router.back();
              }}
            >
              <Image
                source={appImages.backArrow}
                contentFit="contain"
                style={[styles.backArrow, backIconStyle]}
              />
            </TouchableOpacity>
          )}
          {userProfile && (
            <View style={styles.userProfileContainer}>
              {/* <Image source={appImages.dummyImage} contentFit='cover'  style={styles.headerUserImage} /> */}
              <View style={styles.userProfileTextContainer}>
                <View style={[styles.flexView, { gap: wp(50) }]}>
                  <Text style={styles.name}>Hello Sarah</Text>
                  {notificationIcon && (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={OnPressNotificationIcon}
                    >
                      <Image
                        source={appImages.notificationIcon}
                        contentFit="contain"
                        style={styles.notificationIcon}
                      />
                    </TouchableOpacity>
                  )}
                </View>
                <Text style={styles.descirption}>
                  {"Book your queue tickets anytime, anywhere."}
                </Text>
              </View>
            </View>
          )}
        </View>
      ) : (
        <View style={{ width: wp(spaceOnLeftSideWhenNoIcons || 8) }}></View>
      )}

      {!hideHeader && centerIcons && !inVisibleHeader && (
        <View>
          <Text style={styles.centerTitle}>{centerTitle}</Text>
        </View>
      )}

      {!hideHeader && rightIcons && !inVisibleHeader ? (
        <View style={styles.flexView}>
          {/* { notificationIcon &&
                <TouchableOpacity activeOpacity={0.7} onPress={OnPressNotificationIcon}>
                 <Image source={appImages.notificationIcon} contentFit='contain'  style={styles.notificationIcon} />
                 <View style={styles.notificationBadgeContainer} >
                 <View style={styles.notificationBadge} >
                  <Text style={styles.notificationBadgeText} >1</Text>
                 </View>
                 </View>
                </TouchableOpacity>
              } */}
          <Image
            source={appImages.notificationIcon}
            contentFit="contain"
            style={styles.notificationIcon}
          />
        </View>
      ) : (
        <View style={{ width: wp(spaceOnRightSideWhenNoIcons || 8) }}></View>
      )}
    </View>
  );
};

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number,
  reverseAllHeaderColor?: string
) =>
  StyleSheet.create({
    headerMainView: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginHorizontal: wp(4),
    },
    flexView: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    backArrow: {
      width: wp(8),
      height: wp(8),
      tintColor: reverseAllHeaderColor || colors.dark,
    },
    headerUserImage: {
      width: wp(10),
      height: wp(10),
      borderRadius: wp(5),
    },
    userProfileContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    userProfileTextContainer: {
      marginLeft: wp(3),
    },
    name: {
      fontSize: responsiveFontSize(2.2),
      fontFamily: FontFamily.appBold,
      color: reverseAllHeaderColor || colors.white,
      lineHeight: 33,
    },
    descirption: {
      fontSize: responsiveFontSize(1.6),
      fontFamily: FontFamily.appMedium,
      color: reverseAllHeaderColor || colors.white,
      lineHeight: 24,
    },
    centerTitle: {
      fontSize: responsiveFontSize(1.8),
      fontFamily: FontFamily.appSemiBold,
      color: reverseAllHeaderColor || colors.dark,
      lineHeight: 27,
    },
    notificationIcon: {
      width: wp(6),
      height: wp(6),
      tintColor: colors.white,
    },
    notificationBadgeContainer: {
      position: "absolute",
      right: wp(-1.7),
      top: wp(-1),
      width: wp(4.5),
      height: wp(4.5),
      borderRadius: wp(2.5),
      backgroundColor: colors.white,
      // borderWidth:wp(0.1),
      // borderColor:colors.grey,
      justifyContent: "center",
      alignItems: "center",
    },
    notificationBadge: {
      width: wp(3.5),
      height: wp(3.5),
      backgroundColor: colors.redColor,
      borderRadius: wp(3),
      justifyContent: "center",
      alignItems: "center",
    },
    notificationBadgeText: {
      fontSize: responsiveFontSize(1),
      fontFamily: FontFamily.appBold,
      color: colors.white,
    },
    threeDotsIcon: {
      width: wp(6),
      height: wp(6),
      tintColor: reverseAllHeaderColor || colors.dark,
    },
    shareIcon: {
      width: wp(6),
      height: wp(6),
      tintColor: reverseAllHeaderColor || colors.dark,
    },
    downloadIcon: {
      width: wp(6),
      height: wp(6),
      tintColor: reverseAllHeaderColor || colors.dark,
    },
    settingIcon: {
      width: wp(6),
      height: wp(6),
      tintColor: reverseAllHeaderColor || colors.dark,
    },
  });

export default memo(Header);
