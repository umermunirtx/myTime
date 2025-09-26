import { Header } from "@/components";
import CText from "@/components/CText";
import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation, useTheme } from "@/services";
import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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
  grey2: string;
  agentBubble: string;
  userBubble: string;
  chatInputBackground: string;
  textBlackColor: string;
  background: string;
  secondaryThemeColor: string;
  inputFieldBackground: string;
  otpBackground: string;
}

interface Message {
  id: string;
  text: string;
  time: string;
  fromUser: boolean;
}

const initialMessages: Message[] = [
  {
    id: "1",
    text: "Hi! How can I help you today?",
    time: "11:15",
    fromUser: false,
  },
  {
    id: "2",
    text: "I want to cancel my booking but the app won't let me.",
    time: "11:15",
    fromUser: true,
  },
  {
    id: "3",
    text: "I'd be happy to help you with that! Can you please share your booking reference number?",
    time: "11:15",
    fromUser: false,
  },
  {
    id: "4",
    text: "I want to cancel my booking but the app won't let me.",
    time: "11:15",
    fromUser: true,
  },
];

const Support = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const { bottom } = useSafeAreaInsets();

  const styles = useMemo(
    () =>
      createStyles(
        colors,
        windowWidth,
        windowHeight,
        isPortrait,
        wp,
        hp,
        bottom
      ),
    [colors, windowWidth, windowHeight, isPortrait, wp, hp, bottom]
  );

  const handleSend = () => {
    if (input.trim() === "") return;

    const newMessage = {
      id: Date.now().toString(),
      text: input,
      time: "11:16", // TODO: replace with dynamic time
      fromUser: true,
    };

    setMessages([...messages, newMessage]);
    setInput("");
  };

  const renderItem = ({ item }: { item: Message }) => {
    const isUser = item.fromUser;
    return (
      <View
        style={[
          styles.messageWrapper,
          isUser ? styles.userWrapper : styles.agentWrapper,
        ]}
      >
        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.agentBubble,
          ]}
        >
          <CText size={2} color={colors.textBlackColor} style={styles.messageText}>
            {item.text}
          </CText>
          <CText
            size={1.5}
            color={isUser ? "#464646" : colors.grey2}
            style={isUser ? styles.timeInsideRight : styles.timeInsideLeft}
          >
            {item.time}
          </CText>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.flex1}
    >
      <Header
        hideHeader={false}
        inVisibleHeader={false}
        colors={colors}
        statusBarBackgroundColor={colors.transparent}
        barStyleWhiteColor={false}
        backIcon={true}
        leftIcons={true}
        centerTitle="Customer Support"
        centerIcons
      />

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.chatContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Input Box */}
      <View style={styles.inputContainer}>
        <Image source={appImages.cameraIcon} style={styles.avatar} />
        <TextInput
          placeholder="Type your message..."
          value={input}
          onChangeText={setInput}
          style={styles.input}
          placeholderTextColor={colors.placeholderTextColor}
        />
        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
          <Image source={appImages.send} style={styles.sendIcon} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Support;

const createStyles = (
  colors: ThemeColors,
  windowWidth: number,
  windowHeight: number,
  isPortrait: boolean,
  wp: (percentage: number) => number,
  hp: (percentage: number) => number,
  bottom: number
) =>
  StyleSheet.create({
    flex1: {
      flex: 1,
      marginBottom: bottom,
      backgroundColor: colors.background,
    },
    chatContainer: {
      padding: wp(4),
      paddingBottom: hp(10),
    },
    messageWrapper: {
      marginBottom: wp(5),
      maxWidth: "80%",
    },
    agentWrapper: {
      alignSelf: "flex-start",
    },
    userWrapper: {
      alignSelf: "flex-end",
    },
    bubble: {
      padding: wp(3),
      borderRadius: wp(3),
    
      alignItems: "center",
      justifyContent: "space-between",
    },
    agentBubble: {
        flexDirection: "row",
      
      backgroundColor: colors.inputFieldBackground,
    },
    userBubble: {
        
        flexDirection: "row-reverse",
      backgroundColor: colors.secondaryThemeColor,
    },
    messageText: {
      flexShrink: 1,
      marginRight: wp(2),
      fontFamily: FontFamily.appLight,
    },
    timeInsideLeft: {
      textAlign: "left",
      marginLeft: wp(3),
    },
    timeInsideRight: {
      textAlign: "right",
      marginRight: wp(3),
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      padding: wp(3),
      marginHorizontal: wp(4),
      borderRadius: wp(2),
      borderColor: colors.grey,
      backgroundColor: colors.otpBackground,
    },
    input: {
      flex: 1,
      fontSize: responsiveFontSize(2.2),
      fontFamily: FontFamily.appLight,
      marginLeft: wp(2),
      marginRight: wp(2),
      color: colors.textBlackColor,
      paddingVertical: wp(1),
    },
    avatar: {
      width: wp(8),
      height: wp(8),
    },
    sendButton: {
      padding: wp(1),
    },
    sendIcon: {
      width: wp(6),
      height: wp(6),
      resizeMode: "contain",
    },
  });
