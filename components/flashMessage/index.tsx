import { StatusBar, StyleSheet } from "react-native";
import { showMessage } from "react-native-flash-message";
import { responsiveFontSize } from "react-native-responsive-dimensions";

interface FlashAlertProps {
  type: "S" | "E" | "I"; // Define allowed types
  title?: string;
  description?: string;
  onclick?: () => void;
  duration?: number;
}

export const FlashAlert = ({
  type,
  title = "Provide Title",
  description = "Provide description",
  onclick = undefined,
  duration = 3000,
}: FlashAlertProps) => {
  showMessage({
    message: title,
    description: description,
    type: type === "S" ? "success" : type === "E" ? "danger" : "info",
    onPress: onclick,
    duration: duration,
    textStyle: styles.descriptionStyle,
    titleStyle: styles.titleStyle,
    style: [
      styles.containerStyle,
      {
        backgroundColor:
          type === "S" ? "green" : type === "E" ? "#DC3545" : "#0D6EFD",
      },
    ],
  });
};

const styles = StyleSheet.create({
  containerStyle: {
    marginTop: StatusBar.currentHeight,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,
    elevation: 5,
    borderRadius: 8,
  },
  titleStyle: {
    color: "white",
    fontSize: responsiveFontSize(2),
  },
  descriptionStyle: {
    color: "white",
    fontSize: responsiveFontSize(1.5),
  },
});
