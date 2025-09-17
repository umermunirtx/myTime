import { Tabs, usePathname } from "expo-router";

import { CustomTabBar, HapticTab, TabBarBackground } from "@/components";
import { useOrientation, useTheme } from "@/services";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const isWithOutTabsScreen =
    pathname?.includes("withOutTabs") || pathname?.includes("create");
  const { colors } = useTheme();
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();

  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primaryThemeColor,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="tickets"
        options={{
          title: "My Tickets",
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: "Wallet",
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
        }}
      />
    </Tabs>
  );
}
