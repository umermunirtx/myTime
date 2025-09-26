// import * as Clipboard from 'expo-clipboard';
import * as ImagePicker from "expo-image-picker";
import { Alert, Linking } from "react-native";
import { FlashAlert } from "../../components/flashMessage";

import { Platform } from "react-native";

export const pickImageFromLibrary = async (
  allowsMultipleSelection = false, // safer default for iOS
  allowsEditing = false,
  mediaTypes = ImagePicker.MediaTypeOptions.Images,
  aspect = [4, 3],
  quality = 1
) => {
  try {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      FlashAlert(
        "E",
        "Permission",
        "Sorry, we need camera roll permissions to make this work!"
      );
      return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes,
      allowsEditing,
      aspect,
      quality,
      allowsMultipleSelection: Platform.OS === "ios" ? allowsMultipleSelection : false, // prevent Android crash
    });

    if (result.canceled) {
      return null;
    }

    const images = result.assets?.map((image) => image.uri);
    return images;
  } catch (error) {
    console.log("Image Picker Error:", error);
    return null;
  }
};


export const fromatDOBForInputField = (date) => {
  const cleaned = date?.replace(/\D/g, "");
  let formattedDate = cleaned?.slice(0, 2);

  if (cleaned?.length > 2) {
    formattedDate += "-" + cleaned.slice(2, 4);
  }

  if (cleaned?.length > 4) {
    formattedDate += "-" + cleaned.slice(4, 8);
  }

  return formattedDate;
};

export const getCoordinates = async (latitude, longitude, type) => {
  await fetch(
    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${""}`,
    {
      method: "GET",
    }
  )
    .then((response) => response.json())
    .then((result) => {
      const address = result?.results[0].formatted_address;
      console.log("address", address);
    })
    .catch((error) => {
      console.log("error is", error);
    });
};

export const openGmail = (email) => {
  const mailtoURL = `mailto:${email}`;
  Linking.canOpenURL(mailtoURL)
    .then((supported) => {
      if (supported) {
        Linking.openURL(mailtoURL);
      } else {
        Alert.alert("Error", "Unable to open Gmail.");
      }
    })
    .catch((err) => console.error("Error opening Gmail:", err));
};

export const dialPhoneNumber = (phoneNumber) => {
  const telURL = `tel:${phoneNumber}`;
  Linking.canOpenURL(telURL)
    .then((supported) => {
      if (supported) {
        Linking.openURL(telURL);
      } else {
        Alert.alert("Error", "Unable to open dialer.");
      }
    })
    .catch((err) => console.error("Error opening dialer:", err));
};

// export const copyToClipboard = async (text,showAlert=true) => {
//   try {
//     await Clipboard.setStringAsync(text);
//     if (showAlert) {
//       Alert.alert('Copied!', 'Text has been copied to clipboard');
//     }
//   } catch (error) {
//     console.error('Failed to copy:', error);
//     if (showAlert) {
//       Alert.alert('Error', 'Failed to copy to clipboard');
//     }
//   }
// };

export const openWebsite = (websiteURL) => {
  Linking.canOpenURL(websiteURL)
    .then((supported) => {
      if (supported) {
        Linking.openURL(websiteURL);
      } else {
        Alert.alert("Error", "Unable to open browser.");
      }
    })
    .catch((err) => console.error("Error opening website:", err));
};
