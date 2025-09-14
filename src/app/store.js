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

const persistConfig = {
  key: "registration",
  version: 1,
  storage,
  whitelist: ["user", "accessToken"], // що саме зберігати
};

const persistedRegistrationReducer = persistReducer(
  persistConfig,
  registrationReducer
);

export const store = configureStore({
  reducer: {
    registration: persistedRegistrationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
