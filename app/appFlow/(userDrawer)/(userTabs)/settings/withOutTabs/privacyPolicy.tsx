import {
    Header,
    MainWrapper,
    ParentWrapper,
    PrivacyAndTermsComponent
} from "@/components";
import {
    useOrientation,
    useTheme
} from "@/services";
import { StyleSheet } from "react-native";
  
  interface ThemeColors {
    primaryThemeColor: string;
    redColor: string;
    transparent: string;
    disabled: string;
    white: string;
    placeholderTextColor: string;
    dark: string;
    grey: string;
  }

  
  const PrivacyPolicy = () => {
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
      <ParentWrapper colors={colors}>
       <Header
            hideHeader={false}
            inVisibleHeader={false}
            colors={colors}
            statusBarBackgroundColor={colors.transparent}
            barStyleWhiteColor={false}
            leftIcons={true}
            backIcon={true}
            userProfile={false}
            centerIcons={true}
            centerTitle={"Privacy Policy"}
            rightIcons={false}
            notificationIcon={false}
            downloadIcon={false}
            spaceOnRightSideWhenNoIcons={0}
          />
        <MainWrapper colors={colors}  >
            <PrivacyAndTermsComponent />
        </MainWrapper>
      </ParentWrapper>
    );
  };
  
  export default PrivacyPolicy;
  
  const createStyles = (
    colors: ThemeColors,
    windowWidth: number,
    windowHeight: number,
    isPortrait: boolean,
    wp: (percentage: number) => number,
    hp: (percentage: number) => number
  ) =>
    StyleSheet.create({
     
    });
  