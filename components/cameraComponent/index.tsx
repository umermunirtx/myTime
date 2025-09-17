import { FontFamily } from "@/constants/Fonts";
import { appImages, pickImageFromLibrary, useOrientation } from "@/services";
import { Camera, CameraView } from "expo-camera";
import { Image } from "expo-image";
import { useFocusEffect } from "expo-router";
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { memo, useCallback, useRef, useState } from "react";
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

interface CameraComponentProps {
  colors: ThemeColors;
  cameraMode: string | null;
  videoPreview?: boolean;
  onCapture: (uri: string) => void;
  onPickImage: (uri: string) => void;
  handleSavedClick: () => void;
  handleNotSavedClick: () => void;
  videoUri?: string | null;
  thumbnailImage?: string | null;
}

const CameraComponent: React.FC<CameraComponentProps> = ({
  colors,
  cameraMode,
  videoPreview,
  onCapture,
  onPickImage,
  handleSavedClick,
  handleNotSavedClick,
  videoUri,
  thumbnailImage,
}) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const insets = useSafeAreaInsets();
  const cameraRef = useRef<CameraView>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [flashMode, setFlashMode] = useState<"on" | "off">("off");
  const [torch, setTorch] = useState<boolean>(false);
  const [cameraKey, setCameraKey] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const player = useVideoPlayer(videoUri as string, player => {
    player.loop = true;
    player.play();
  });
  // const { isPlaying } = useEvent(player, "playingChange", {
  //   isPlaying: player.playing,
  // });
  // const { status, error } = useEvent(player, "statusChange", {
  //   status: player.status,
  // });

  const checkPermission = async () => {
    const { status } = await Camera.getCameraPermissionsAsync();
    const { status: status2 } = await Camera.getMicrophonePermissionsAsync();
    setHasPermission(status === "granted" && status2 === "granted");
  };

  const requestPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    const { status: status2 } =
      await Camera.requestMicrophonePermissionsAsync();
    console.log("status", status, "status2", status2);
    setHasPermission(status === "granted" && status2 === "granted");
    setShowModal(false);
  };

  useFocusEffect(
    useCallback(() => {
      checkPermission();
      requestPermission();
      setCameraKey((prev) => prev + 1);
      return () => {
        setTorch(false);
        setHasPermission(null);
        setFacing("back");
        setFlashMode("off");
        setShowModal(false);
        cameraRef.current = null;
        setCameraKey(0);
        setIsRecording(false);
      };
    }, [])
  );

  const handleCapture = async () => {
    if (cameraRef.current) {
      if(cameraMode == 'video'){
      if (isRecording) {
        cameraRef.current.stopRecording();
        setIsRecording(false);
      } else {
        setIsRecording(true);
        const video = await cameraRef.current.recordAsync();
        console.log(` ${cameraMode} picked`,video)
        onCapture(video && (video.uri as any)); // Pass video URI to the parent
      }}
      else{
        const image = await cameraRef.current.takePictureAsync({
         quality: 1,
         skipProcessing: true,
        });
        console.log(` ${cameraMode} picked`,image)
        onCapture(image && (image.uri as any));
      }
    }
  };

  const handlePauseResume = async () => {
    if (cameraRef.current) {
      setIsPaused(!isPaused);
      await cameraRef.current.toggleRecordingAsync(); 
    }
  };

  const handlePick = async () => {
    const uri = await pickImageFromLibrary(false, true, cameraMode == 'video' ?  ["videos"] : ["images"]);
    console.log(` ${cameraMode} picked`,uri)
    onPickImage(uri as any);
  };

  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp,
    insets?.bottom
  );

  if (hasPermission === null) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      />
    );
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
                We need access to your camera. Please grant permission to
                continue.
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
      {!thumbnailImage ? (
        <CameraView
          key={cameraKey}
          onCameraReady={() => console.log("Camera is ready")}
          facing={facing}
          flash={flashMode}
          enableTorch={torch}
          style={StyleSheet.absoluteFillObject}
          ref={cameraRef}
          // for video only
          mode={cameraMode == "video" ? "video" : 'picture'}
          {...(cameraMode === "video" && {
            autofocus: "on", // autofocus only for video mode
            videoQuality: "720p",
            videoBitrate: 10_000_000,
            videoStabilizationMode: "auto",
          })}
          // No video props for photo mode
          {...(cameraMode === "photo" && {
            autofocus: "on", // autofocus for photo mode, no other video props
          })}
        />
      ) : videoPreview ? 
      
      <VideoView style={StyleSheet.absoluteFill} player={player} nativeControls={false} contentFit="cover" />
      :
      (
        <Image
          source={thumbnailImage}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
      ) 
    
    }

      <View style={styles.overlay}>
        {!thumbnailImage && (
          <View style={styles.sideControls}>
            <TouchableOpacity
              onPress={() => setFacing(facing === "back" ? "front" : "back")}
              style={styles.iconButton}
            >
              <Image source={appImages?.flipIcon} style={styles.iconImage} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setTorch((prev) => !prev)}
              style={styles.iconButton}
            >
              <Image source={appImages?.flashIcon} style={styles.iconImage} />
            </TouchableOpacity>
          </View>
        )}

        {!thumbnailImage ? (
          <View style={styles.bottomControls}>
            {isRecording ? (
              <TouchableOpacity onPress={handlePauseResume}>
                <Image
                  source={isPaused ? appImages?.playIcon : appImages?.pauseIcon}
                  style={styles.pauseResumeIcon}
                />
              </TouchableOpacity>
            ) : (
              <View style={styles.emptyView} />
            )}
            <TouchableOpacity onPress={handleCapture}>
              <Image
                source={
                  isRecording
                    ? appImages?.stopCaptureCameraIcon
                    : appImages?.captureCameraIcon
                }
                style={styles.captureIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handlePick}>
              <Image
                source={appImages?.galleryIcon}
                style={styles.galleryIcon}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.bottomControls}>
            <TouchableOpacity onPress={handleNotSavedClick}>
              <Image source={appImages?.notSaved} style={styles.captureIcon} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSavedClick}>
              <Image source={appImages?.saved} style={styles.captureIcon} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default memo(CameraComponent);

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
      bottom: bottomInset+20,
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
    },
    emptyView: {
      width: wp(10),
      height: wp(10),
    },
    pauseResumeIcon: {
      width: wp(12),
      height: wp(12),
      borderRadius: wp(8),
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
