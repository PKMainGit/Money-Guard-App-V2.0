// src/features/logout/operations.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api";
import Cookies from "js-cookie";

// очищення інших слайсів
import { clearRegistration } from "../registration/slice";
import { clearLoginisation } from "../loginisation/slice";
import { resetSession, disableAutoRefresh } from "../refreshSession/slice";
import { clearLogoutTimer } from "../refreshSession/utils/logoutTimer";

export const logoutThunk = createAsyncThunk(
  "session/logout", // одна назва для всіх випадків
  async (navigate, { dispatch, rejectWithValue }) => {
    try {
      // 1. Запит на бекенд для видалення сесії/refresh-cookie
      await moneyGuardAPI.post("/auth/logout");

      // 2. Очистити Redux-стани
      dispatch(clearRegistration());
      dispatch(clearLoginisation());
      dispatch(resetSession());

      // 3. Зупинити таймери автологауту
      clearLogoutTimer();

      // 4. (опційно) видалити додаткові куки, якщо вони є
      Cookies.remove("refreshToken");
			Cookies.remove("sessionID");
			
			dispatch(disableAutoRefresh());

      navigate("/login", { replace: true });
      return true;
    } catch (err) {
      clearLogoutTimer();
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
