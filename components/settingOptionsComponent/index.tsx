import { FontFamily } from '@/constants/Fonts';
import { appImages, useOrientation } from '@/services';
import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import ToggleSwitch from 'toggle-switch-react-native';

interface ThemeColors {
  redColor: string;
  white: string;
  dark: string;
  grey: string;
  primaryThemeColor: string;
  textBlackLightColor: string;
  inputFieldBackground: string;
}

interface SettingOptionsComponentProps {
  item: any; 
  onPress: () => void; 
  isOn: boolean;
  onToggle: (isOn: boolean) => void;
  colors: ThemeColors; 
  isDestructive?: boolean;
}

const SettingOptionsComponent: React.FC<SettingOptionsComponentProps> = ({ item, onPress, isOn, onToggle, colors }) => {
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
    <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={styles.option}>
      <View style={styles.leftContainer}>
      <Image
          source={item?.icon}
          style={styles.icon}
          resizeMode="contain"
      />
      <Text style={[styles.label,{color:item?.isDestructive && colors.redColor}]}>{item.title}</Text>
      </View>

      {item.isToggle ? (
        <ToggleSwitch
          isOn={isOn}  
          onColor={colors.primaryThemeColor}
          offColor={colors.grey}
          size="small"
          onToggle={onToggle} 
        />
      ) : (
        <Image
          source={appImages?.rightArrow}
          style={styles.rightArrow}
          resizeMode="contain"
        />
      )}
    </TouchableOpacity>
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
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      // marginHorizontal: wp(4),
      justifyContent: 'space-between',
      marginBottom: wp(4),
      backgroundColor: colors.inputFieldBackground,
      padding: wp(4),
      borderRadius: wp(3),
      borderWidth: wp(0.1),
      borderColor: colors.inputFieldBackground,
    },
    leftContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: wp(3),
    },
    label: {
      fontSize: responsiveFontSize(2.2),
      fontFamily: FontFamily.appRegular,
      color: colors.textBlackLightColor,
    },
    icon: {
      width: wp(5),
      height: wp(5),
    },
    rightArrow: {
      width: wp(5),
      height: wp(5),
    },
  });

export default memo(SettingOptionsComponent);
