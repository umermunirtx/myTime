import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation } from "@/services";
import { Camera, CameraView } from "expo-camera";
import { Image } from "expo-image";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  transparent: string;
  disabled: string;
  white: string;
  placeholderTextColor: string;
  dark: string;
  grey: string;
}

interface CameraControlsProps {
  colors: ThemeColors;
  onCapture: (uri: string) => void;
  onPickImage: (uri: string) => void;
}

const CameraControls: React.FC<CameraControlsProps> = ({ colors, onCapture, onPickImage }) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const insets = useSafeAreaInsets();
  const cameraRef = useRef<CameraView>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [flashMode, setFlashMode] = useState<"on" | "off">("off");
  const [torch, setTorch] = useState<boolean>(false);
  const [cameraKey, setCameraKey] = useState(0);

  const checkPermission = async () => {
    const { status } = await Camera.getCameraPermissionsAsync();
    setHasPermission(status === "granted");
  };

  const requestPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === "granted");
    setShowModal(false);
  };

  useFocusEffect(
    useCallback(() => {
      checkPermission();
      setCameraKey(prev => prev + 1);
      return () => {
        setTorch(false);
        setHasPermission(null);
        setFacing("back");
        setFlashMode("off");
        setShowModal(false);
        cameraRef.current = null;
        setCameraKey(0);
      };
    }, [])
  );

  const handleCapture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.5,
        skipProcessing: true,
      });
      onCapture(photo.uri);
    }
  };

  const handlePick = async () => {
    const { pickImageFromLibrary } = await import("@/services");
    const uri = await pickImageFromLibrary(false, false);
    onPickImage(uri as any);
  };

  const styles = createStyles(colors, windowWidth, windowHeight, isPortrait, wp, hp,insets?.bottom);

  if (hasPermission === null) {
    return <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]} />;
  }

  if (hasPermission === false) {
    return (
      <View style={styles.noPermission}>
        <Text style={styles.noPermissionText}>No access to camera</Text>
        <TouchableOpacity
          style={styles.permissionButton}
          onPress={() => setShowModal(true)}
        >
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>

        <Modal visible={showModal} transparent animationType="slide">
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Camera Permission</Text>
              <Text style={styles.modalText}>
                We need access to your camera. Please grant permission to continue.
              </Text>
              <Pressable onPress={requestPermission} style={styles.modalButton}>
                <Text style={styles.modalButtonText}>Allow Access</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        key={cameraKey}
        onCameraReady={() => console.log("Camera is ready")}
        facing={facing}
        flash={flashMode}
        enableTorch={torch}
        style={StyleSheet.absoluteFillObject}
        ref={cameraRef}
      />
      <View style={styles.overlay}>
        <View style={styles.sideControls}>
          <TouchableOpacity onPress={() => setFacing(facing === "back" ? "front" : "back")} style={styles.iconButton}>
            <Image source={appImages?.flipIcon} style={styles.iconImage} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setTorch(prev => !prev)} style={styles.iconButton}>
            <Image source={appImages?.flashIcon} style={styles.iconImage} />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomControls}>
          <View style={styles.emptyView} />
          <TouchableOpacity onPress={handleCapture}>
            <Image source={appImages?.captureCameraIcon} style={styles.captureIcon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handlePick}>
            <Image source={appImages?.galleryIcon} style={styles.galleryIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CameraControls;

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number,
  bottomInset: number
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.dark,
    },
    noPermission: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: wp(10),
    },
    noPermissionText: {
      color: colors.white,
      fontSize: responsiveFontSize(2.5),
      fontFamily: FontFamily.appRegular,
      textAlign: "center",
      marginBottom: hp(2),
    },
    permissionButton: {
      backgroundColor: colors.white,
      paddingHorizontal: wp(6),
      paddingVertical: hp(1.2),
      borderRadius: wp(2),
    },
    permissionButtonText: {
      color: colors.primaryThemeColor,
      fontFamily: FontFamily.appMedium,
      fontSize: responsiveFontSize(2),
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      width: wp(80),
      backgroundColor: colors.white,
      borderRadius: wp(2),
      padding: wp(5),
      alignItems: "center",
    },
    modalTitle: {
      fontSize: responsiveFontSize(2.5),
      color: colors.primaryThemeColor,
      fontFamily: FontFamily.appMedium,
      marginBottom: hp(1),
    },
    modalText: {
      fontSize: responsiveFontSize(2),
      color: colors.grey,
      textAlign: "center",
      marginBottom: hp(2),
    },
    modalButton: {
      backgroundColor: colors.primaryThemeColor,
      paddingVertical: hp(1.5),
      paddingHorizontal: wp(8),
      borderRadius: wp(1),
    },
    modalButtonText: {
      color: colors.white,
      fontFamily: FontFamily.appMedium,
      fontSize: responsiveFontSize(2),
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: "space-between",
      padding: wp(4),
    },
    sideControls: {
      position: "absolute",
      right: wp(4),
      top: hp(15),
      alignItems: "center",
      gap: hp(3),
    },
    iconButton: {
      alignItems: "center",
    },
    iconImage: {
      width: wp(10),
      height: wp(20),
      tintColor: colors.white,
      marginBottom: 2,
    },
    bottomControls: {
      position: "absolute",
      width: windowWidth,
      bottom: bottomInset,
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
    },
    emptyView: {
      width: wp(10),
      height: wp(10),
    },
    captureIcon: {
      width: wp(16),
      height: wp(16),
      borderRadius: wp(8),
    },
    galleryIcon: {
      width: wp(10),
      height: wp(10),
      borderRadius: wp(2),
    },
  });