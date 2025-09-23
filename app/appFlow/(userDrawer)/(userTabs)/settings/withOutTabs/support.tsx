import { Header } from "@/components";
import CText from "@/components/CText";
import { FontFamily } from "@/constants/Fonts";
import { appImages, useOrientation, useTheme } from "@/services";
import { useState } from "react";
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
  // Added for chat screen
  agentBubble: string;
  userBubble: string;
  chatInputBackground: string;
  textBlackColor: string;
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

const support = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: any) => state.userData);
  const { windowWidth, windowHeight, isPortrait, wp, hp } = useOrientation();
  const { colors } = useTheme();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const { bottom } = useSafeAreaInsets();
  const styles = createStyles(
    colors,
    windowWidth,
    windowHeight,
    isPortrait,
    wp,
    hp,
    bottom
  );

  const handleSend = () => {
    if (input.trim() === "") return;

    const newMessage = {
      id: Date.now().toString(),
      text: input,
      time: "11:16", // You can replace this with dynamic time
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
          styles.messageContainer,
          isUser ? styles.userMessage : styles.agentMessage,
        ]}
      >
        {!isUser && (
          <View style={styles.timeStamp}>
            <CText size={2} color={colors.grey2} style={styles.timeText}>
              {item.time}
            </CText>
          </View>
        )}
        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.agentBubble,
          ]}
        >
          <CText size={2} color={isUser ? colors.white : colors.textBlackColor}>
            {item.text}
          </CText>
        </View>
        {isUser && (
          <View style={styles.timeStamp}>
            <CText size={1.5} color={colors.grey2} style={styles.timeText}>
              {item.time}
            </CText>
          </View>
        )}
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
        <Image
          source={appImages.cameraIcon1} // replace with your own avatar or placeholder
          style={styles.avatar}
        />
        <TextInput
          placeholder="Type your message..."
          value={input}
          onChangeText={setInput}
          style={styles.input}
          placeholderTextColor={colors.placeholderTextColor}
        />
        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
          <Image
            source={appImages.send} // replace with your send icon
            style={styles.sendIcon}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default support;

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
    messageContainer: {
      flexDirection: "row",
      alignItems: "flex-end",
      marginBottom: wp(3),
    },
    agentMessage: {
      justifyContent: "flex-start",
    },
    userMessage: {
      justifyContent: "flex-end",
    },
    bubble: {
      maxWidth: "70%",
      padding: wp(3),
      borderRadius: wp(3),
    },
    agentBubble: {
      backgroundColor: colors.inputFieldBackground,
      borderTopLeftRadius: 0,
    },
    userBubble: {
      backgroundColor: colors.secondaryThemeColor,
      borderTopRightRadius: 0,
    },
    timeStamp: {
      justifyContent: "flex-end",
      marginHorizontal: wp(2),
    },
    timeText: {
      // Styles are now handled by CText props
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      padding: wp(3),
      marginHorizontal: wp(2),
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
      width: wp(6),
      height: wp(6),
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
