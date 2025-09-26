import {
  AppModal,
  Description,
  Header,
  MainWrapper,
  ParentWrapper,
  UploadphotoCircle,
} from "@/components";
import InputField from "@/components/inputField";
import { FontFamily } from "@/constants/Fonts";
import {
  appImages,
  handleNameCheck,
  pickImageFromLibrary,
  useOrientation,
  useTheme,
} from "@/services";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import {
  Keyboard,
  StyleSheet,
  View
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useDispatch, useSelector } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  transparent: string;
  disabled: string;
  white: string;
  placeholderTextColor: string;
  dark: string;
  grey: string;
  heading: string;
}

interface Errors {
  name?: string;
  age?: string;
}

const EditProfile = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  console.log("userInfo", userInfo);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [errors, setErrors] = useState<Errors>({});
  const [image, setImage] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [showModal, setShowModal] = useState<boolean>(false);

  const handleEditProfile = useCallback(() => {
    Keyboard.dismiss();
    if (!handleNameCheck(name, errors, setErrors, true)) return;
    setShowModal(true);
    setTimeout(() => {
      setShowModal(false);
      setTimeout(() => {
        router.back();
      }, 200);
    }, 1000);
  }, [errors, setErrors, dispatch]);

  const handleUploadImage = useCallback(async () => {
    Keyboard.dismiss();
    const pickedImageUri = await pickImageFromLibrary(false, false);
    if (pickedImageUri) {
      setImage(pickedImageUri[0]);
    }
  }, [setImage]);

  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp
  );

  return (
    <ParentWrapper colors={colors}>
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={true}
        backIcon={true}
        userProfile={false}
        centerIcons={true}
        centerTitle={"Edit Profile"}
        rightIcons={false}
        notificationIcon={false}
        downloadIcon={false}
        spaceOnRightSideWhenNoIcons={0}
      />
      <MainWrapper
        colors={colors}
        showButton={true}
        buttonTitle={"UPDATE PROFILE"}
        onButtonPress={handleEditProfile}
      >
        <Description
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean eget pharetra arcu. Phasellus leo ."
          colors={colors}
        />
        <View style={styles.spaceBeweenInputs}>
          <UploadphotoCircle
            editable={true}
            colors={colors}
            image={image}
            onPressImage={handleUploadImage}
          />

          <InputField
             leftIcon={appImages.editProfileIcon}
            colors={colors}
            title={"Name"}
            value={name}
            placeholder="Enter your name"
            keyboardType="default"
            onChangeText={(text) => {
              setName(text);
              handleNameCheck(text, errors, setErrors, false);
            }}
            errorText={errors?.name}
          />
          <InputField
            leftIcon={appImages.address}
            colors={colors}
            title={"Address"}
            value={age}
            placeholder="Add your address"
            keyboardType="default"
            onChangeText={(text) => {
              setAge(text);
            }}
            errorText={errors?.age}
          />
        </View>
      </MainWrapper>
      <AppModal
        visible={showModal}
        onClose={() => {
          // setShowModal(false), router.back();
        }}
        title="Profile Updated"
        message="Sed dignissim nisl a vehicula fringilla. Nulla faucibus dui tellus, ut dignissim"
        colors={colors}
      />
    </ParentWrapper>
  );
};

export default EditProfile;

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number
) =>
  StyleSheet.create({
    spaceBeweenInputs: {
      rowGap: wp(4),
        paddingBottom:wp(70)
    },
    genderLabel: {
      fontSize: responsiveFontSize(2),
      color: colors.heading,
      marginBottom: wp(2.5),
      fontFamily: FontFamily.appRegular,
    },
    radioGroup: {
      flexDirection: "column",
      rowGap: wp(3),
    },
    radioItem: {
      flexDirection: "row",
      alignItems: "center",
    },
    outerCircle: {
      width: wp(4.5),
      height: wp(4.5),
      borderRadius: wp(2.25),
      borderWidth: 1,
      borderColor: colors.heading,
      justifyContent: "center",
      alignItems: "center",
      marginRight: wp(3),
    },
    innerCircle: {
      width: wp(2.5),
      height: wp(2.5),
      borderRadius: wp(1.25),
      backgroundColor: colors.primaryThemeColor,
    },
    radioLabel: {
      fontSize: responsiveFontSize(2),
      color: colors.grey,
      fontFamily: FontFamily.appRegular,
    },
  });
