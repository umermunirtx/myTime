import CText from "@/components/CText";
import { appImages, useOrientation, useTheme } from "@/services";
import React, { memo } from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

interface ThemeColors {
  cardBackground: string;
  textBlackColor: string;
  grey2: string;
  orange: string;
  black: string;
  redColor: string;
}

export interface BankCardItem {
  image: ImageSourcePropType;
  title: string;
  distance: string;
  status: string;
  isFavorite: boolean;

  branches?: string;
  description?: string;
}

interface BankCardProps {
  item: BankCardItem;
  onFavoritePress?: () => void;
  onPress?: () => void;
  varient?: "primary" | "secondary";
}

const BankCard: React.FC<BankCardProps> = memo(
  ({
    item: {
      image,
      title,
      distance,
      status,
      isFavorite,

      branches,
      description,
    },
    varient = "primary",
    onFavoritePress,
    onPress,
  }) => {
    const { colors } = useTheme();
    const { wp } = useOrientation();
    const styles = createStyles(colors as ThemeColors, wp);

    return (
      <Pressable onPress={onPress} style={styles.card}>
        <Image source={image} style={styles.image} />
        <View style={styles.content}>
          <CText font="semiBold" size={2.5} style={styles.name}>
            {title}
          </CText>

          {varient == "primary" ? (
            <View style={styles.row}>
              <Image
                source={appImages.location} // 🧭 Location icon
                style={styles.icon}
              />
              <CText
                font="semiBold"
                size={2.2}
                lineHeight={24}
                color={colors.grey}
              >
                {distance}
              </CText>
            </View>
          ) : (
            <View style={styles.row}>
              <Image
                source={appImages.branches} // 🧭 Location icon
                style={styles.icon}
              />
              <CText
                font="semiBold"
                size={2.2}
                lineHeight={24}
                color={colors.grey2}
              >
                {branches}
              </CText>
            </View>
          )}

          {varient == "primary" ? (
            <View style={styles.row}>
              <Image
                source={appImages.timer} // 🕒 Clock icon
                style={styles.icon}
              />
              <CText
                font="semiBold"
                lineHeight={24}
                size={2.2}
                color={colors.grey}
              >
                {status}
              </CText>
            </View>
          ) : (
            <CText font="medium" size={1.8} lineHeight={21} color={colors.grey}>
              {description}
            </CText>
          )}
        </View>

        {isFavorite && (
          <TouchableOpacity onPress={onFavoritePress}>
            <Image source={appImages.heart} style={styles.favoriteIcon} />
          </TouchableOpacity>
        )}
      </Pressable>
    );
  }
);

export default BankCard;

const createStyles = (colors: ThemeColors, wp: (val: number) => number) =>
  StyleSheet.create({
    card: {
      flexDirection: "row",
      backgroundColor: colors.cardBackground, // Using theme color
      borderRadius: wp(3),
      padding: wp(3),
      alignItems: "center",
      marginBottom: wp(3),
      // box-shadow: 0px 0px 2px 0px #00000066;
      elevation: 1, // for Android
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 1,
    },
    image: {
      height: wp(20),
      width: wp(20),
      borderRadius: wp(2),
      marginRight: wp(3),
    },
    content: {
      flex: 1,
    },
    name: {
      marginBottom: wp(1),
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: wp(0.5),
    },
    icon: {
      width: wp(3.5),
      height: wp(3.5),
      marginRight: wp(1.5),
      resizeMode: "contain",
    },
    favoriteIcon: {
      width: wp(5),
      height: wp(5),
      resizeMode: "contain",
    },
  });
