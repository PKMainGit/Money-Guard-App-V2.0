// src/features/refreshSession/slice.js
import { createSlice } from "@reduxjs/toolkit";
import { refreshAccessTokenThunk } from "./operations";
import { logoutThunk } from "../logout/operations";
import { showSessionWarning } from "./actions";

const initialState = {
  token: null,
  isRefreshing: false,
  sessionWarning: false,
  autoRefreshEnabled: false,
  error: null,
};

const sessionSlice = createSlice({
  name: "refreshSession",
  initialState,
  reducers: {
		setAccessToken: (s, a) => {
      s.token = a.payload;
    },
    hideSessionWarning: (s) => {
      s.sessionWarning = false;
    },
    enableAutoRefresh: (s) => {
      // ➕ вмикаємо
      s.autoRefreshEnabled = true;
    },
    disableAutoRefresh: (s) => {
      // - вимикаємо
      s.autoRefreshEnabled = false;
    },
    resetSession: () => initialState,
  },
  extraReducers: (b) => {
    b.addCase(showSessionWarning, (s) => {
      s.sessionWarning = true;
    });
		b.addCase(refreshAccessTokenThunk.pending, (s) => {
      s.isRefreshing = true;
      s.error = null;
    });
		b.addCase(refreshAccessTokenThunk.fulfilled, (s, a) => {
      s.isRefreshing = false;
      s.token = a.payload;
			s.sessionWarning = false;
    });
		b.addCase(refreshAccessTokenThunk.rejected, (s, a) => {
      s.isRefreshing = false;
			s.error = a.payload || "Refresh failed";
    });
    b.addCase(logoutThunk.fulfilled, () => initialState);
  },
});

export const {
  setAccessToken,
  hideSessionWarning,
  enableAutoRefresh,
  disableAutoRefresh,
  resetSession,
} = sessionSlice.actions;
export default sessionSlice.reducer;
