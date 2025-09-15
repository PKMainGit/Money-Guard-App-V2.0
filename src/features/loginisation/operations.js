import { createAsyncThunk } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api";
import { armSessionTimers } from "../refreshSession/operations";
import { setAccessToken, enableAutoRefresh } from "../refreshSession/slice";
import { setLoginisationToken } from "./slice";

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (formData, thunkAPI) => {
    try {
      const res = await moneyGuardAPI.post("/auth/login", formData);

      // ⬇️ зберегти accessToken і в refreshSession
      thunkAPI.dispatch(setAccessToken(res.data.data.accessToken));
      thunkAPI.dispatch(setLoginisationToken(res.data.data.accessToken)); // loginisation

      // ✅ запускаємо таймер одразу після успішного логіну
      thunkAPI.dispatch(armSessionTimers());
      // Увімкнути auto-refresh при перезавантаженнях:
      thunkAPI.dispatch(enableAutoRefresh());

      return res.data.data; // → { user, accessToken }
    } catch (err) {
			console.log("[loginThunk] error", err);
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed"
      );
    }
  }
);
