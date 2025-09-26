import { Header, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation, useTheme } from "@/services";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import {
  responsiveFontSize,
  responsiveScreenWidth,
} from "react-native-responsive-dimensions";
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

const Filter = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [sliderValues, setSliderValues] = useState([0, 100]);

  // ✅ States for selections
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedQueues, setSelectedQueues] = useState<number[]>([]);

  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  // ✅ Define your objects here
  const queueOptions = [
    { id: 1, label: "Low wait (1–3 in queue)" },
    { id: 2, label: "Medium wait (4–7 in queue)" },
    { id: 3, label: "Busy (8+)" },
  ];

  // ✅ Toggle handlers
  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service) // remove
        : [...prev, service] // add
    );
  };

  const toggleQueue = (id: number) => {
    setSelectedQueues((prev) =>
      prev.includes(id) ? prev.filter((q) => q !== id) : [...prev, id]
    );
  };

  const Marker = ({ currentValue }) => {
    return (
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <View
          style={{
            height: wp(7.5),
            width: wp(14.2),
            borderRadius: wp(8),
            backgroundColor: colors.secondaryThemeColor,
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            gap: wp(0.5),
          }}
        >
          <Image
            source={appImages.pin}
            style={{
              width: responsiveScreenWidth(2.5),
              height: responsiveScreenWidth(3),
              resizeMode: "contain",
              tintColor: colors.dark,
            }}
          />
          <CText font="semiBold" size={1.2} style={styles.markerLabel}>
            {currentValue}KM
          </CText>
        </View>
        <View
          style={[
            styles.marker,
            {
              borderColor: colors.secondaryThemeColor,
              backgroundColor: colors.secondaryThemeColor,
            },
          ]}
        />
      </View>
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
        centerTitle={"   Filters"}
        rightText="Reset"
        rightTextStyle={styles.filterText}
        rightIcons
        onPressRightText={() => {
          setSliderValues([0, 0]);
          setSelectedServices([]);
          setSelectedQueues([]);
        }}
      />
      <MainWrapper
        showButton
        onButtonPress={() => {
          router.navigate({
            pathname:
              "/appFlow/(userDrawer)/(userTabs)/home/withOutTabs/search",
          });
        }}
        buttonTitle="Apply"
        colors={colors}
      >
        <CText font="semiBold" size={2} lineHeight={24}>
          {"Services"}
        </CText>
        <Spacer height={2} />

        {/* ✅ Example service (Banks) */}
        <TouchableOpacity
        activeOpacity={0.8}
          onPress={() => toggleService("Banks")}
          style={{
            gap: wp(3),
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              borderWidth: wp(0.5),
              borderColor: colors.grey2,
              borderRadius: wp(1),
              backgroundColor: 
               
                 "transparent",
              alignItems: "center",
              justifyContent: "center",
              width: wp(5.5),
              height: wp(5.5),
            }}
          >
            {selectedServices.includes("Banks") && (
              <Image
                source={appImages.tick}
                style={{ width: wp(5), height: wp(5), tintColor: colors.grey2, }}
              />
            )}
          </View>
          <CText font="medium" size={2} lineHeight={24}>
            {"Banks"}
          </CText>
        </TouchableOpacity>

        <Spacer height={2} />

        <CText font="semiBold" size={2} lineHeight={24}>
          {"Queue Status"}
        </CText>
        <Spacer height={2} />

        {/* ✅ Map through the 3 objects */}
        {queueOptions.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => toggleQueue(item.id)}
            style={{
              gap: wp(3),
              flexDirection: "row",
              alignItems: "center",
              marginBottom: hp(1.5),
            }}
          >
            <View
              style={{
                borderWidth: wp(0.5),
                borderColor: colors.grey2,
                borderRadius: wp(1),
                backgroundColor:
                 "transparent",
                alignItems: "center",
                justifyContent: "center",
                width: wp(5.5),
                height: wp(5.5),
              }}
            >
              {selectedQueues.includes(item.id) && (
                <Image
                  source={appImages.tick}
                  style={{
                    width: wp(5),
                    height: wp(5),
                    tintColor: colors.grey2,
                  }}
                />
              )}
            </View>
            <CText font="medium" size={2} lineHeight={24}>
              {item.label}
            </CText>
          </TouchableOpacity>
        ))}

        <Spacer height={2} />
        <CText font="semiBold" size={2} lineHeight={24}>
          {"Distance"}
        </CText>
        <Spacer height={5} />
        <MultiSlider
          min={10}
          max={150}
          step={10}
          values={sliderValues}
          onValuesChange={(values) => setSliderValues(values)}
          selectedStyle={{
            backgroundColor: colors.secondaryThemeColor,
            height: hp(1.3),
            borderRadius: wp(5),
          }}
          unselectedStyle={{
            backgroundColor: colors.inputFieldBackground,
            height: hp(1.3),
            borderRadius: wp(1),
            borderWidth: wp(0.3),
            borderColor: colors.inputFieldBackground,
          }}
          containerStyle={{ alignSelf: "center", marginHorizontal: wp(5) }}
          customMarker={(e) => <Marker currentValue={e.currentValue} />}
          allowOverlap={false}
          snapped
          enableLabel={false}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default Filter;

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
    markerLabel: {
      color: "#000000",
    },
    marker: {
      height: wp(6),
      width: wp(6),
      borderRadius: wp(3),
      borderWidth: wp(0.8),
      marginBottom: wp(7.5),
      marginTop: wp(3),
    },
    sliderLabelRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: wp(3),
      paddingHorizontal: wp(2),
    },
    rangeLabel: {
      fontSize: responsiveFontSize(1.6),
      color: "#000",
    },
    filterText: {
      fontSize: responsiveFontSize(2),
      fontFamily: FontFamily.appSemiBold,
      color: colors.primaryThemeColor,
      lineHeight: 24,
    },
  });
