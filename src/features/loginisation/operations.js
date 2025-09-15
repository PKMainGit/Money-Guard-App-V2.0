import { createAsyncThunk } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api";
import { armSessionTimers } from "../refreshSession/operations";
import { setAccessToken } from "../refreshSession/slice";

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (formData, thunkAPI) => {
    try {
      const res = await moneyGuardAPI.post("/auth/login", formData);

      // ✅ запускаємо таймер одразу після успішного логіну
      thunkAPI.dispatch(armSessionTimers());

      // ⬇️ зберегти accessToken і в refreshSession
      thunkAPI.dispatch(setAccessToken(res.data.data.accessToken));

      return res.data.data; // → { user, accessToken }
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed"
      );
    }
  }
);
