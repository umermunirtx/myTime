import CText from "@/components/CText";
import { appImages, useOrientation, useTheme } from "@/services";
import React, { memo } from "react";
import {
  Image,
  ImageSourcePropType,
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
}

interface BankCardProps {
  item: BankCardItem;
  onFavoritePress?: () => void;
}

const BankCard: React.FC<BankCardProps> = memo(
  ({
    item: { image, title, distance, status, isFavorite },
    onFavoritePress,
  }) => {
    const { colors } = useTheme();
    const { wp } = useOrientation();
    const styles = createStyles(colors as ThemeColors, wp);

    return (
      <View style={styles.card}>
        <Image source={image} style={styles.image} />
        <View style={styles.content}>
          <CText font="semiBold" size={2} style={styles.name}>
            {title}
          </CText>

          <View style={styles.row}>
            <Image
              source={appImages.location} // 🧭 Location icon
              style={styles.icon}
            />
            <CText font="regular" size={1.8} color={colors.grey2}>
              {distance}
            </CText>
          </View>

          <View style={styles.row}>
            <Image
              source={appImages.timer} // 🕒 Clock icon
              style={styles.icon}
            />
            <CText font="regular" size={1.8} color={colors.orange}>
              {status}
            </CText>
          </View>
        </View>

        <TouchableOpacity onPress={onFavoritePress}>
          <Image
            source={isFavorite ? appImages.heart : appImages.heartOutline}
            style={styles.favoriteIcon}
          />
        </TouchableOpacity>
      </View>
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
      elevation: 2, // for Android
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 2,
    },
    image: {
      height: wp(15),
      width: wp(15),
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
