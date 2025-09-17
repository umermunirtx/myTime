import { Header, MainWrapper, ParentWrapper } from "@/components";
import { useOrientation, useTheme } from "@/services";
import { router } from "expo-router";
import { StyleSheet } from "react-native";
import { useDispatch } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
}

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
        OnPressNotificationIcon={() => {
          router.navigate(
            "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/notification"
          );
        }}
      />
      <MainWrapper
        containerStyle={{
          borderTopEndRadius: wp(0),
          borderTopStartRadius: wp(0),
        }}
        colors={colors}
        showButton={false}
      ></MainWrapper>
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
) => StyleSheet.create({});
