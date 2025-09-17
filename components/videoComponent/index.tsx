import { FontFamily } from '@/constants/Fonts';
import { useOrientation } from '@/services';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

interface ThemeColors {
  grey2: string;
  grey: string;
  inputFieldBackground: string;
  primaryThemeColor: string;  
  dark: string;  
}

interface VideoComponentProps {
  colors: ThemeColors;
  videoUri: string;
  title?: string;
}

const VideoComponent: React.FC<VideoComponentProps> = ({ colors, videoUri, title }) => {
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const styles = createStyles(wp, hp, colors);

  const player = useVideoPlayer(videoUri, player => {
    player.loop = true;
    player.play();
  });

  return (
    <View style={styles.mainView}>
       {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.videoContainer}>
        <VideoView
          player={player}
          contentFit="cover"
          style={styles.video}
          allowsFullscreen={true}
          nativeControls={true}
        />
      </View>
    </View>
  );
};

const createStyles = (
  wp: (value: number) => number,
  hp: (value: number) => number,
  colors: ThemeColors
) =>
  StyleSheet.create({
    
    mainView: {
      marginHorizontal: wp(4),
    //   marginBottom: wp(8),
    },
    title: {
         fontFamily: FontFamily.appMedium,
         fontSize: responsiveFontSize(2),
         marginBottom:  wp(2.5),
         color:colors.dark
    },
    videoContainer: {
      borderRadius: wp(4),
      overflow: 'hidden',
      height: wp(57),
      backgroundColor: colors.grey,
    },
    video: {
      width: '100%',
      height: '100%',
      backgroundColor: colors.inputFieldBackground,  
    },
  });

export default memo(VideoComponent);
