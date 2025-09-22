import React from "react";
import { View, ViewStyle } from "react-native";
import {
  responsiveHeight,
  responsiveWidth,
} from "react-native-responsive-dimensions";

type SpacerProps = {
  height?: number;
  width?: number;
  style?: ViewStyle;
};

const Spacer: React.FC<SpacerProps> = ({ height = 0, width = 0, style }) => {
  return (
    <View
      style={[
        { height: responsiveHeight(height), width: responsiveWidth(width) },
        style,
      ]}
    />
  );
};

export default Spacer;
