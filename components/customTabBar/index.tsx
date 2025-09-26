// components/CustomTabBar.tsx
import { FontFamily } from "@/constants/Fonts";
import { useOrientation, useTheme } from "@/services";
import { usePathname } from "expo-router";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { AlertModal } from "../alertModal";

interface ThemeColors {
  primaryThemeColor: string;
  grey3: string;
  white: string;
}

export default function CustomTabBar({ state, descriptors, navigation }: any) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const isWithOutTabsScreen =
    pathname?.includes("withOutTabs") || pathname?.includes("create");
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp,
    colors
  );

  const height = wp(20);
  const borderRadius = wp(0);
  // const [showModal, setShowModal] = useState<boolean>(false);
  const CUSTOM_ICONS: Record<string, any> = {
    home: require("@/assets/images/homeTabIcon.png"),
    tickets: require("@/assets/images/myTickets.png"),
    wallet: require("@/assets/images/wallet.png"),
    settings: require("@/assets/images/settingsTabIcon.png"),
  };

  const formatLabel = (label: string) => {
    return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
  };

  const shouldApplyTint = (
    routeName: string,
    isFocused: boolean,
    colors: ThemeColors
  ): object | null => {
    const noTintRoutes = ["create", "profile"];
    if (noTintRoutes.includes(routeName)) {
      return null;
    }
    return { tintColor: isFocused ? colors.primaryThemeColor : colors.grey3 };
  };

  return (
    <View
      style={[
        styles.container,
        {
          // height,
          // borderRadius,
          bottom: Platform.OS == "ios" ? wp(2) : insets.bottom,
          display: isWithOutTabsScreen ? "none" : "flex",
        },
      ]}
    >
      <View style={styles.tabContent}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            console.log("route", route.name);

            if (!event.defaultPrevented) {
              // if (route.name === "alerts") {
              //   // Prevent navigation and show modal
              //   console.log("Show modal for alerts");
              //   setShowModal(true);
              // } else if (!isFocused) {
              navigation.navigate(route.name);
              // }
            }
          };

          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              style={styles.tabButton}
              activeOpacity={0.8}
            >
              <Image
                source={CUSTOM_ICONS[route.name]}
                style={{
                  width: wp(8),
                  height: wp(8),
                  ...(shouldApplyTint(route.name, isFocused, colors) || {}),
                }}
              />
              <Text
                style={{
                  color: isFocused ? colors.primaryThemeColor : colors.grey3,
                  fontFamily: FontFamily.appMedium,
                  fontSize: responsiveFontSize(1.5),
                  textTransform:"capitalize",
                  paddingHorizontal:wp(1)
                }}
              >
                {formatLabel(label)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {/* <AlertModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        colors={colors}
      /> */}
    </View>
  );
}

const createStyles = (
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: any,
  hp: any,
  colors: ThemeColors
) =>
  StyleSheet.create({
    container: {},
    tabContent: {
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
      height: wp(20),
      backgroundColor: colors.white,

      // Shadow effect
      shadowColor: "#000",
      shadowOffset: { width: 0, height: -3 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 5,
    },
    tabButton: {
      justifyContent: "center",
      alignItems: "center",
      flex: 1,
      rowGap: wp(2),
     
    },
  });
