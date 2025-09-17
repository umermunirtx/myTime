import { Header, MainWrapper, NotificationComponent, ParentWrapper } from "@/components";
import { appImages, useOrientation, useTheme } from "@/services";
import React from "react";
import {
  FlatList
} from "react-native";



const notifications = [
  {
    id: "1",
    icon: appImages.notificationTickIcon,
    title: "Deep Breath Exercise Done",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "2",
    icon: appImages.notificationBellIcon,
    title: "User Wants to contact",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "3",
    icon: appImages.notificationBellIcon,
    title: "User Wants to contact",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "4",
    icon: appImages.notificationBellIcon,
    title: "Reminder",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "5",
    icon: appImages.notificationTickIcon,
    title: "Deep Breath Exercise Done",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "6",
    icon: appImages.notificationBellIcon,
    title: "Reminder",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "7",
    icon: appImages.notificationTickIcon,
    title: "Deep Breath Exercise Done",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "8",
    icon: appImages.notificationBellIcon,
    title: "Reminder",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "9",
    icon: appImages.notificationTickIcon,
    title: "Deep Breath Exercise Done",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
  {
    id: "10",
    icon: appImages.notificationBellIcon,
    title: "Reminder",
    date: "2 day ago | 09:24 AM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    type: "info",
  },
];

const NotificationScreen = () => {
  const { colors } = useTheme();
  const { wp } = useOrientation();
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
        centerIcons={true}
        centerTitle="Notifications"
      />
      <MainWrapper colors={colors} showButton={false}>
        <FlatList
          data={notifications}
          keyExtractor={(item,index) => index?.toString()}
          renderItem={({ item }) => (
            <NotificationComponent item={item} colors={colors} />
          )}
          showsVerticalScrollIndicator={false}
        />
      </MainWrapper>
    </ParentWrapper>
  );
};

export default NotificationScreen;


