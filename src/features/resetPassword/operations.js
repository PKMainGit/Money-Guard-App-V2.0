import { createAsyncThunk } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api"; // твій інстанс axios
import toast from "react-hot-toast";

export const sendResetEmail = createAsyncThunk(
  "resetPassword/sendEmail",
  async (credentials, thunkAPI) => {
    try {
      const { data } = await moneyGuardAPI.post(
        "/auth/send-reset-email",
        credentials
      );
      toast.success("Reset email sent");
      return data;
    } catch (e) {
      toast.error(e.response?.data?.message || e.message);
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const changePassword = createAsyncThunk(
  "resetPassword/changePassword",
  async (payload, thunkAPI) => {
    try {
      const { data } = await moneyGuardAPI.post("/auth/reset-pwd", payload);
      toast.success("Password updated");
      return data;
    } catch (e) {
      toast.error(e.response?.data?.message || e.message);
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);
