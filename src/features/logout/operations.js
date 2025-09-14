import { createAsyncThunk } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api";
import Cookies from "js-cookie";

// ⚠️ тут імпортуйте action-и зі слайсів де зберігається юзер/токени
import { clearRegistration } from "../registration/slice";
import { clearLoginisation } from "../loginisation/slice";

export const logoutThunk = createAsyncThunk(
  "/logout",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      // 1. Запит на бек
      await moneyGuardAPI.post("/auth/logout");

      // 2. Видалення токенів/юзера в Redux
      dispatch(clearRegistration());
      dispatch(clearLoginisation());

      // 3. Чистимо кукі (refreshToken, sessionID)
      Cookies.remove("refreshToken");
      Cookies.remove("sessionID");

      return true;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
