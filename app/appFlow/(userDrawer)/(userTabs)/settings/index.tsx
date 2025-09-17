import {
  Header,
  MainWrapper,
  ParentWrapper,
  SettingOptionsComponent,
} from "@/components";
import { appImages, useOrientation, useTheme } from "@/services";
import { updateUser } from "@/store/reducers/userDataSlice";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  transparent: string;
  disabled: string;
  white: string;
  placeholderTextColor: string;
  heading: string;
  grey: string;
  genderCardBackground: string;
  grey4: string;
}

const Settings = () => {
  const dispatch = useDispatch();
  const { colors, theme, setThemeManually } = useTheme();
  const { wp } = useOrientation();
  const styles = createStyles(wp, colors);
  const [isOn, setIsOn] = useState(theme === "dark");

  const onToggle = useCallback(
    (isOn: boolean) => {
      setIsOn(isOn);
      setThemeManually(isOn ? "dark" : "light"); // set theme based on toggle
    },
    [setThemeManually]
  );

  const settingArray = [
    {
      id: 1,
      title: "Edit Profile",
      icon: appImages?.editProfileIcon,
      isToggle: false,
      route:
        "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/editProfile",
    },
    {
      id: 2,
      title: "Language",
      icon: appImages?.world,
      isToggle: false,
      route: "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/languages",
    },
    {
      id: 5,
      title: "Change Password",
      icon: appImages?.changePasswordIcon,
      isToggle: false,
      route:
        "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/updatePassword",
    },
    {
      id: 3,
      title: "Favourites",
      icon: appImages?.favouritesIcon,
      isToggle: false,
      route: "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/favourites",
    },
    {
      id: 4,
      title: "Customer Support",
      icon: appImages?.customerSupportIcon,
      isToggle: false,
      route: "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/support",
    },
    {
      id: 6,
      title: "About App",
      icon: appImages?.aboutIcon,
      isToggle: false,
      route: "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/aboutApp",
    },
    {
      id: 7,
      title: "Privacy Policy",
      icon: appImages?.privacyPolicyIcon,
      isToggle: false,
      route:
        "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/privacyPolicy",
    },
    {
      id: 8,
      title: "Logout",
      icon: appImages?.logoutIcon,
      isToggle: false,
      onPress: () => {
        dispatch(updateUser({}));
        router.replace("/authFlow/signin");
      },
    },
    {
      id: 9,
      title: "Delete Account",
      icon: appImages?.deleteAccountIcon,
      isToggle: false,
      route:
        "/appFlow/(userDrawer)/(userTabs)/settings/withOutTabs/deleteAccount",
      isDestructive: true,
    },
  ];

  return (
    <ParentWrapper colors={colors}>
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={false}
        backIcon={false}
        centerIcons={true}
        centerTitle="Settings"
      />
      <MainWrapper colors={colors} showButton={false}>
        <FlatList
          data={settingArray}
          renderItem={({ item }) => (
            <SettingOptionsComponent
              colors={colors}
              item={item}
              isOn={isOn}
              onToggle={onToggle}
              onPress={() => {
                item?.route
                  ? router.navigate(item?.route as any)
                  : item?.onPress?.();
              }}
            />
          )}
          keyExtractor={(item, index) => index?.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            marginHorizontal: wp(4),
            marginTop: wp(4),
            marginBottom: wp(20),
          }}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default Settings;

const createStyles = (wp: (percent: number) => number, colors: ThemeColors) =>
  StyleSheet.create({});
