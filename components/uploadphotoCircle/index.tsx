import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation } from "@/services";
import { Image } from "expo-image";
import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface ThemeColors {
   dark: string 
}

interface UploadPhotoCircleProps {
  colors: ThemeColors;
  title?: string;
  changeUploadphotoCircleView?: object;
  image?: any;
  onPressImage?: () => void;
  editable?: boolean;
  showUserName?: boolean;
  onPressTouchingMainImage?: () => void;
}

const UploadphotoCircle: React.FC<UploadPhotoCircleProps> = ({
  colors,
  title,
  changeUploadphotoCircleView,
  image,
  onPressImage,
  onPressTouchingMainImage,
  editable = false,
  showUserName = false,
}) => {
  console.log("image", image);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(windowWidth, windowHeight, isPortrait, wp, hp, colors);

  return (
    <View style={[changeUploadphotoCircleView]}>
      {title && <Text style={styles.title}>{title}</Text>}
      <TouchableOpacity activeOpacity={onPressTouchingMainImage ? 0.7 : 1 } onPress={onPressTouchingMainImage} style={styles.mainView}>
        {image.length > 0 ? (
          <Image
            source={{ uri: image }}
            contentFit="cover"
            style={styles.imageStyle}
          />
        ) : (
          <Image
            source={appImages.dummyImage}
            contentFit="contain"
            style={styles.imageStyle}
          />
        )}
        {editable && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPressImage}
            style={styles.cameraIconView}
          >
            <Image
              source={appImages.cameraIcon}
              contentFit="contain"
              style={styles.cameraIconStyle}
            />
          </TouchableOpacity>
        )}
      </TouchableOpacity>
      {showUserName && (
        <Text style={[styles.nameStyle, { color: colors.dark }]}>Mike Torello</Text>
      )}
    </View>
  );
};

const createStyles = (
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (value: number) => number,
  hp: (value: number) => number,
  colors: ThemeColors
) =>
  StyleSheet.create({
    title:{
       fontFamily:FontFamily.appRegular,
        fontSize:responsiveFontSize(2),
        color: colors.dark,
        marginBottom: wp(2.5),
    },
    mainView: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    imageStyle: {
      height: wp(35),
      width: wp(35) ,
      borderRadius: wp(17),
      resizeMode: "cover",
    },
    cameraIconView: {
      position: "absolute",
      bottom:  wp(0.5),
      paddingLeft:  wp(20),
    },
    cameraIconStyle: {
      width: wp(8) ,
      height:  wp(8) ,
      resizeMode: "contain",
    },
    nameStyle: {
      marginTop: wp(2),
      fontFamily: FontFamily.appRegular,
      fontSize: responsiveFontSize(2.2),
      textAlign: "center",
    },
  });

export default memo(UploadphotoCircle);

