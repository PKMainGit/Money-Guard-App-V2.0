import { createAsyncThunk } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api";

// thunk для реєстрації
export const registerThunk = createAsyncThunk(
  "auth/register",
  async (formData, thunkAPI) => {
    try {
      const res = await moneyGuardAPI.post("/auth/register", formData);
      // бекенд повертає { status, message, data: { user, accessToken } }
      return res.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Registration failed"
      );
    }
  }
);
