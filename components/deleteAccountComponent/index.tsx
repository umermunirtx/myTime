import { FontFamily } from '@/constants/Fonts';
import { appImages, useOrientation } from '@/services';
import { Image } from 'expo-image';
import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

interface ThemeColors {
    textBlackColor: string;
    redDarkColor: string;
  }

interface DeleteAccountComponentProps {
  colors: ThemeColors;
}

const DeleteAccountComponent: React.FC<DeleteAccountComponentProps> = ({colors }) => {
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
    <View>
         <View style={styles.deleteContainer}>
          <Image
            source={appImages?.redWarningIcon}
            style={styles.image}
            contentFit="contain"
            />
          <Text style={styles.deleteText}>Delete your account will:</Text>
         </View>

         <View style={styles.deleteDescriptionContainer}>
         <Text style={styles.deleteDescription}>
           We're sorry to see you go. If you're sure you want to delete your Moment App account, please be aware that this action is permanent and cannot be undone. All of your personal information, including your Moment App and settings, will be permanently deleted.
         </Text>
         <Text style={styles.deleteDescription}>
           If you're having trouble with your account or have concerns, please reach out to us at [contact email or support page] before proceeding with the account deletion. We'd love to help you resolve any issues and keep you as a valued Moment user.
         </Text>
         </View>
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
        deleteContainer: {
            flexDirection: "row",
            alignItems: "center",
            gap: wp(2),
            marginHorizontal: wp(4),
          },
          image: {
            width: wp(6),
            height: wp(6),
          },
          deleteDescriptionContainer:{
              marginHorizontal: wp(4),
              marginVertical: wp(4),
              gap: wp(4),
          },
          deleteText: {
            fontSize: responsiveFontSize(2.2),
            fontFamily: FontFamily.appBold,
            color: colors.redDarkColor,
          },
          deleteDescription: {
            fontSize: responsiveFontSize(2),
            fontFamily: FontFamily.appLight,
            color: colors.textBlackColor,
            lineHeight:wp(6)
          },
});

export default memo(DeleteAccountComponent);
