import { AppModal, Header, MainWrapper, ParentWrapper } from "@/components";
import CText from "@/components/CText";
import Spacer from "@/components/spacer";
import { FontFamily } from "@/constants/Fonts";
import { globalStyles } from "@/constants/globalStyles";
import { appImages, useOrientation, useTheme } from "@/services";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from "react-native";
import {
  responsiveFontSize,
  responsiveHeight,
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
  background?: string;
  secondaryThemeColor?: string;
  textBlackColor?: string;
  grey1?: string;
  offWhite?: string;
  inputFieldBackground?: string;
}

const mockBankData = [
  {
    id: "loan",
    image: appImages.finance,
    title: "Financial Loan",
  },
  {
    id: "atm",
    image: appImages.finance,
    title: "ATM Card",
  },
  {
    id: "account",
    image: appImages.finance,
    title: "Account Opening",
  },
];

const BookTicket = () => {
  const dispatch = useDispatch();
  const { later } = useLocalSearchParams();
  const userInfo = useSelector((state: any) => state.userData);
  const [showModal, setShowModal] = useState(false);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();

  const [isEnabled, setIsEnabled] = useState(false);
  const [selectedDate, setSelectedDate] = useState("07"); // default active date
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null); // ✅ service selection state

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
        backIcon={true}
        leftIcons={true}
        centerIcons={true}
        centerTitle={"Book Ticket"}
      />
      <MainWrapper
        onButtonPress={() => {
          setShowModal(true);
          setTimeout(() => {
            setShowModal(false);
            setTimeout(() => {
              router.back()
            }, 200);
          }, 1000);
        }}
        showButton
        buttonTitle="10 Point To book"
        colors={colors}
      >
        {/* Branch Info */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <CText font="bold" lineHeight={27} size={2.2}>
            {"Orange Bank – Downtown"}
          </CText>
          <CText
            font="semiBold"
            color={colors.primaryThemeColor}
            lineHeight={27}
            size={2}
          >
            {"Open Now"}
          </CText>
        </View>

        <Spacer height={1} />

        <View
          style={{
            flexDirection: "row",
            gap: wp(3),
            alignItems: "center",
          }}
        >
          <Image
            source={appImages.location}
            style={{
              height: responsiveHeight(2.5),
              width: responsiveHeight(2.5),
              alignSelf: "flex-start",
            }}
          />
          <CText color={colors.grey} font="semiBold" lineHeight={24} size={2.2}>
            {"123 Main Street, Downtown • \n2.5 km away"}
          </CText>
        </View>

        {/* Services */}
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={2.2}>
          {"Select Services"}
        </CText>
        <Spacer height={2} />

        <FlatList
          keyExtractor={(item) => item.id}
          data={mockBankData}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedLanguage(item.id)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: colors.background,
                padding: wp(4),
                marginBottom: wp(3),
                marginHorizontal: wp(0.5),
                borderRadius: wp(3),
                shadowColor: "#00000066",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                elevation: 6,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: wp(3),
                }}
              >
                <Image
                  source={item.image}
                  style={{
                    height: responsiveHeight(2.8),
                    width: responsiveHeight(2.8),
                  }}
                />
                <CText font="semiBold" lineHeight={27} size={2.2}>
                  {item.title}
                </CText>
              </View>

              {/* Radio Button */}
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
                      borderRadius: wp(1.5),
                      backgroundColor: colors.primaryThemeColor,
                    }}
                  />
                )}
              </View>
            </Pressable>
          )}
        />

        {/* Date Selection (only if later=true) */}
        {later == "true" && (
          <>
            <Spacer height={2} />
            <CText font="semiBold" lineHeight={27} size={2.2}>
              {"Select Date"}
            </CText>
            <Spacer height={2} />

            {/* Month navigation */}
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: wp(3) }}
            >
              <Ionicons
                name="chevron-back"
                size={wp(6)}
                color={colors.primaryThemeColor}
              />
              <CText font="semiBold" lineHeight={27} size={2.2}>
                {"January 2025"}
              </CText>
              <Ionicons
                name="chevron-forward"
                size={wp(6)}
                color={colors.primaryThemeColor}
              />
            </View>

            <Spacer height={2} />

            {/* Dates scrollable */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[
                { day: "MON", date: "07" },
                { day: "TUE", date: "08" },
                { day: "WED", date: "09" },
                { day: "THU", date: "10" },
                { day: "FRI", date: "11" },
                { day: "SAT", date: "12" },
                { day: "SUN", date: "13" },
              ].map((item) => {
                const isActive = selectedDate === item.date;
                return (
                  <Pressable
                    key={item.date}
                    onPress={() => setSelectedDate(item.date)}
                    style={{
                      backgroundColor: isActive
                        ? colors.primaryThemeColor
                        : colors.inputFieldBackground,
                      width: wp(18),
                      padding: wp(2.5),
                      paddingVertical: wp(3),
                      borderRadius: wp(2),
                      marginRight: wp(4),
                      alignItems: "center",
                    }}
                  >
                    <CText
                      font="semiBold"
                      lineHeight={27}
                      size={2.2}
                      color={isActive ? colors.white : "#515151"}
                    >
                      {item.day}
                    </CText>
                    <CText
                      font="semiBold"
                      lineHeight={27}
                      size={2.2}
                      color={isActive ? colors.white : "#515151"}
                    >
                      {item.date}
                    </CText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </>
        )}

        {/* Ticket Review */}
        <Spacer height={2} />
        <CText font="semiBold" lineHeight={27} size={2.2}>
          {"Ticket Review"}
        </CText>
        <Spacer height={2} />

        <Pressable
          style={{
            borderRadius: wp(3),
            marginBottom: wp(3),
            padding: wp(4),
            shadowColor: "#00000066",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 2,
          }}
        >
          <View
            style={[
              globalStyles.justifyContentSpaceBetween,
              { gap: wp(3), alignItems: "center" },
            ]}
          >
            <CText font="semiBold" lineHeight={24} size={2}>
              {"Ticket Number"}
            </CText>
            <CText
              color={colors.secondaryThemeColor}
              font="bold"
              lineHeight={27}
              size={2}
            >
              {"A021"}
            </CText>
          </View>
          <Spacer height={2} />

          <View
            style={[
              globalStyles.justifyContentSpaceBetween,
              { gap: wp(3), alignItems: "center" },
            ]}
          >
            <CText font="semiBold" lineHeight={24} size={2}>
              {"Queue Position"}
            </CText>
            <CText color={colors.grey1} font="medium" lineHeight={27} size={2}>
              {"4 People Ahead"}
            </CText>
          </View>

          <Spacer height={2} />

          <View
            style={[
              globalStyles.justifyContentSpaceBetween,
              { gap: wp(3), alignItems: "center" },
            ]}
          >
            <CText font="semiBold" lineHeight={24} size={2}>
              {"Estimated Wait"}
            </CText>
            <CText color={colors.grey1} font="medium" lineHeight={27} size={2}>
              {"12-15 minutes"}
            </CText>
          </View>

          <Spacer height={2} />

          <View
            style={[
              globalStyles.justifyContentSpaceBetween,
              { gap: wp(3), alignItems: "center" },
            ]}
          >
            <CText font="semiBold" lineHeight={24} size={2}>
              {"Current Ticket Serving"}
            </CText>
            <CText color={colors.grey1} font="medium" lineHeight={27} size={2}>
              {"A015"}
            </CText>
          </View>
        </Pressable>

        {/* Notify toggle */}
        <Spacer height={2} />
        <View
          style={[
            globalStyles.justifyContentSpaceBetween,
            {
              alignItems: "center",
              backgroundColor: colors.secondaryThemeColor,
              padding: wp(4),
              borderRadius: wp(3),
            },
          ]}
        >
          <View
            style={[
              globalStyles.justifyContentCenter,
              { flexDirection: "row", alignItems: "center", gap: wp(2) },
            ]}
          >
            <Image
              source={appImages.notificationIcon}
              style={{
                height: responsiveHeight(2.2),
                width: responsiveHeight(2.2),
              }}
            />
            <CText color={colors.textBlackColor} lineHeight={27} size={2.2}>
              {"Notify me when I'm next"}
            </CText>
          </View>
          <Switch
            value={isEnabled}
            onValueChange={(val) => setIsEnabled(val)}
            trackColor={{ false: colors.grey, true: colors.primaryThemeColor }}
            thumbColor={isEnabled ? colors.white : colors.offWhite}
            ios_backgroundColor={colors.grey}
          />
        </View>
        <Spacer height={2} />
      </MainWrapper>

      {/* Confirmation Modal */}
      <AppModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        
        colors={colors}
        title="Ticket Reserved Successfully"
        message={
          "Your ticket A032 has been booked for\nOrange Bank – Downtown. You are\ncurrently 3rd in line. We’ll notify you\nwhen it’s almost your turn."
        }
      />
    </ParentWrapper>
  );
};

export default BookTicket;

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
