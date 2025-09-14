import { createAsyncThunk } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api";

// ✅ thunk для логіну
export const loginThunk = createAsyncThunk(
  "auth/login",
  async (formData, thunkAPI) => {
    try {
      // formData = { email, password }
      const res = await moneyGuardAPI.post("/auth/login", formData);

      // бекенд повертає:
      // {
      //   status: 200,
      //   message: 'Successfully logged in an user!',
      //   data: { user, accessToken }
      // }
      return res.data.data; // → { user, accessToken }
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed"
      );
    }
  }
);
