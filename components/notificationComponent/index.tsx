import { FontFamily } from '@/constants/Fonts';
import { useOrientation } from '@/services';
import { Image } from 'expo-image';
import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

interface ThemeColors {
  textBlackColor: string;
  grey2: string;
  grey4: string;
  textBlackLightColor: string;
  white: string;
  primaryThemeColor: string;
}

interface NotificationComponentProps {
  item: any;
  colors: ThemeColors
}

const NotificationComponent: React.FC<NotificationComponentProps> = ({ item, colors }) => {
 const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );
  return (
     <View style={styles.card}>
          <View style={styles.row}>
            <Image source={item.icon} style={styles.icon} contentFit="contain" />
            <View style={styles.textContent}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          </View>
          {item.type === "action" && (
            <View style={styles.buttonRow}>
              <TouchableOpacity activeOpacity={0.7} style={styles.rejectButton}>
                <Text style={styles.rejectText}>REJECT</Text>
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.7} style={styles.acceptButton}>
                <Text style={styles.acceptText}>ACCEPT</Text>
              </TouchableOpacity>
            </View>
          )}
          <Text style={styles.description}>{item.description}</Text>
        </View>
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
    card: {
      marginBottom: wp(4),
      marginHorizontal: wp(4),
    },
    row: {
      flexDirection: "row",
      gap: wp(3),
    },
    icon: {
      width: wp(14),
      height: wp(14),
    },
    textContent: {
      flex: 1,
      gap: wp(1.5),
    },
    title: {
      fontFamily: FontFamily.appSemiBold,
      fontSize: responsiveFontSize(2),
      color: colors.textBlackColor,
    },
    date: {
      fontFamily: FontFamily.appRegular,
      fontSize: responsiveFontSize(1.8),
      color: colors.grey2,
    },
    description: {
      fontFamily: FontFamily.appRegular,
      fontSize: responsiveFontSize(1.8),
      color: colors.textBlackLightColor,
      marginTop: wp(2),
    },
    buttonRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: wp(3),
      marginTop: wp(2),
    },
    rejectButton: {
      backgroundColor: colors.grey4,
      paddingVertical: wp(2),
      paddingHorizontal: wp(6),
      borderRadius: wp(2),
      flex: 1,
    },
    rejectText: {
      fontFamily: FontFamily.appRegular,
      color: colors.white,
      textAlign: "center",
    },
    acceptButton: {
      backgroundColor: colors.primaryThemeColor,
      paddingVertical: wp(2),
      paddingHorizontal: wp(6),
      borderRadius: wp(2),
      flex: 1,
    },
    acceptText: {
      fontFamily: FontFamily.appRegular,
      color: colors.white,
      textAlign: "center",
    },
  });

export default memo(NotificationComponent);
