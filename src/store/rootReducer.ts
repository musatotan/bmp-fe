import { combineReducers } from "@reduxjs/toolkit";
import { submissionsApi, submissionsReducer } from "./slices/submissions";
import { toastReducer } from "./slices/toast";

export const rootReducer = combineReducers({
  // RTK Query API reducers
  [submissionsApi.reducerPath]: submissionsApi.reducer,

  // Regular slice reducers
  submissions: submissionsReducer,
  toast: toastReducer,
});
