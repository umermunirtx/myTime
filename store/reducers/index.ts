import { combineReducers } from "@reduxjs/toolkit";
import userSlice from "./userDataSlice";

const rootReducer = combineReducers({
  userData: userSlice,
});

export default rootReducer;
