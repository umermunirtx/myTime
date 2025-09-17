import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  splash: null,
  user: {},
  isSurvey: false,
  token: null,
  refreshToken: null,
  isRemember: false,
  device: null,
  userRole: null,
  selectedLanguage: null,
  selectedVideoLanguage: null,
  unreadNotificationCount: 0,
  notificationPremission: true,
  location: {},
  appStateLastTime: "active",
  rememberSelectedTab: 'Home',
  socialLogin: null,
  screenNameToNavigateFromOTP: null,
  organizerEventEditScreenName: null,
  blockUser: false
};
export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    saveSplash: (state, action) => {
      state.splash = action.payload;
    },
    updateUser: (state, action) => {
      state.user = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
    },
    saveLoginRemember: (state, action) => {
      state.isRemember = action.payload;
    },
    userSurveySave: (state, action) => {
      state.isSurvey = action.payload;
    },
    deviceIdAndFCMToken: (state, action) => {
      state.device = action.payload;
    },
    unreadedNotification: (state, action) => {
      state.unreadNotificationCount = action.payload;
    },
    userRoleType: (state, action) => {
      state.userRole = action.payload;
    },
    selectLanguage: (state, action) => {
      state.selectedLanguage = action.payload;
    },
    selectVideoLanguage: (state, action) => {
      state.selectedVideoLanguage = action.payload;
    },
    whereToNavigateFromOTP: (state, action) => {
      state.screenNameToNavigateFromOTP = action.payload;
    },
    organizerEventEditScreen: (state, action) => {
      state.organizerEventEditScreenName = action.payload;
    },
    logout: (state) => {
      state.user = {};
      state.location = {};
      // state.token = null;
      // state.refreshToken = null;
      // state.isSurvey = false;
      // state.isRemember = false;
      // state.splash = false;
      // state.deviceToken = null;
      // state.device = {};
      // state.unreadNotificationCount = 0;
    },
    saveNotificationPremission: (state, action) => {
      state.notificationPremission = action.payload;
    },
    userLocationSave: (state, action) => {
      state.location = action.payload;
    },
    appStateSave: (state, action) => {
      state.appStateLastTime = action.payload;
    },
    setSelectedTabs:(state, action) => {
      state.rememberSelectedTab = action.payload;
    },
    socialLoginDataSave: (state, action) => {
      state.socialLogin = action.payload
    },
    blockedUser: (state, action) => {
      state.blockUser = action.payload;
    }
  }
});
export const {
  saveSplash,
  updateUser,
  saveLoginRemember,
  userSurveySave,
  setToken,
  deviceIdAndFCMToken,
  unreadedNotification,
  userRoleType,
  selectLanguage,
  selectVideoLanguage,
  logout,
  saveNotificationPremission,
  userLocationSave,
  appStateSave,
  setSelectedTabs,
  socialLoginDataSave,
  whereToNavigateFromOTP,
  organizerEventEditScreen,
  blockedUser
} = userSlice.actions;
export default userSlice.reducer;
