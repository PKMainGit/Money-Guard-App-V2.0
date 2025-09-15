import { createAsyncThunk, createAction } from "@reduxjs/toolkit";
import { moneyGuardAPI } from "../../services/api";
import { clearLogoutTimer, startLogoutTimer } from "./utils/logoutTimer";
import { showSessionWarning } from "./actions";
import { logoutThunk } from "../logout/operations";

// Ця action нам зручна, щоб "підхопити" токен із слайсу логіну
export const loginFulfilledRearmTimer = createAction(
  "session/loginFulfilledRearmTimer"
);

// Ре-фреш access токена за refresh cookie (HttpOnly)
export const refreshAccessTokenThunk = createAsyncThunk(
  "session/refreshAccess",
  async (_, thunkAPI) => {
    try {
      const { data } = await moneyGuardAPI.post("/auth/refresh"); // повертає { accessToken }
      return data.accessToken;
    } catch (e) {
      // Якщо рефреш не вдалий — робимо жорсткий логаут
      thunkAPI.dispatch(logoutThunk());
      return thunkAPI.rejectWithValue(e.response?.data || e.message);
    }
  }
);

// Хелпер: (пере)запуск таймерів після логіну/рефрешу
export const armSessionTimers = () => (dispatch) => {
  clearLogoutTimer();
  startLogoutTimer(
    dispatch,
    {
      // передаємо сам thunk, без першого dispatch
      onLogout: logoutThunk,
      onWarning: showSessionWarning,
    },
    5 * 60_000,
    3 * 60_000
  );
};
