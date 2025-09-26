import {
  Header,
  MainWrapper,
  ParentWrapper,
  UploadphotoCircle,
} from "@/components";
import CText from "@/components/CText";
import InputField from "@/components/inputField";
import Spacer from "@/components/spacer";
import {
  appImages,
  handleNameCheck,
  pickImageFromLibrary,
  useOrientation,
  useTheme,
} from "@/services";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { Keyboard, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

interface ThemeColors {
  primaryThemeColor: string;
  redColor: string;
  transparent: string;
  disabled: string;
  white: string;
  placeholderTextColor: string;
  heading: string;
  grey: string;
}

interface Errors {
  name?: string;
  age?: string;
}

const Profile = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  console.log("userInfo", userInfo);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [image, setImage] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [errors, setErrors] = useState<Errors>({});

  const handleProfile = useCallback(() => {
    Keyboard.dismiss();
    if (!handleNameCheck(name, errors, setErrors, true)) return;
    router.navigate("/authFlow/successMessage");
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
    <ParentWrapper backgroundColor={colors.primaryThemeColor} colors={colors}>
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        leftIcons={true}
        backIcon={true}
        changeHeaderView={{ backgroundColor: colors.primaryThemeColor }}
        backIconStyle={{ tintColor: colors.white }}
      />

      <View style={{ marginHorizontal: wp(4) }}>
        <Spacer height={2} />
        <CText size={3} font="extraBold" lineHeight={36} color={colors.white}>
          {"Create Your Profile"}
        </CText>
        <Spacer height={1} />
        <CText size={2} font="bold" lineHeight={24} color={colors.white}>
          {
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vitae mattis enim"
          }
        </CText>
        <Spacer height={4} />
      </View>
      <MainWrapper
        colors={colors}
        showButton={true}
        buttonTitle={"NEXT"}
        onButtonPress={handleProfile}
      >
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
            // errorText={errors?.age}
          />

          {/* {  
                userInfo?.userRole == 'User' &&
                <InputField
                    colors={colors}
                    // title={"Enter Name"}
                    value={description}
                    placeholder="Place Holder"
                    keyboardType="default"
                    onChangeText={(text) => {
                        setDescription(text);
                    }}
                    // errorText={errors?.name}
                    multiLineStatus={true}
                    numberOfLinesToShow={10}
                    textAlign={"top"}
                    changeInputStyle={{
                      height:  wp(40),
                    }}
                    changeContainer={{
                        paddingTop:
                          Platform.OS == "android" ? 0 :  wp(2) ,
                        paddingBottom:
                          Platform.OS == "android" ? 0 :  wp(2) ,
                    }}

                />
             } */}
        </View>
      </MainWrapper>
    </ParentWrapper>
  );
};

export default Profile;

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
  });
