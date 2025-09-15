import { configureStore } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

import registrationReducer from "../features/registration/slice";
import loginisationReducer from "../features/loginisation/slice";
import { logoutReducer } from "../features/logout/slice";
import resetPasswordReducer from "../features/resetPassword/slice";
import sessionReducer from "../features/refreshSession/slice"// ← новий імпорт

// Persist для реєстрації
const persistRegistrationConfig = {
  key: "registration",
  version: 1,
  storage,
  whitelist: ["user", "accessToken"],
};

// Persist для логіну
const persistLoginConfig = {
  key: "loginisation",
  version: 1,
  storage,
  whitelist: ["user", "token"], // збережи те, що потрібно з loginisationSlice
};

const persistedRegistrationReducer = persistReducer(
  persistRegistrationConfig,
  registrationReducer
);
const persistedLoginisationReducer = persistReducer(
  persistLoginConfig,
  loginisationReducer
);

export const store = configureStore({
  reducer: {
    registration: persistedRegistrationReducer,
    loginisation: persistedLoginisationReducer,
    logout: logoutReducer,
    resetPassword: resetPasswordReducer,
    refreshSession: sessionReducer, // ← додано
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
