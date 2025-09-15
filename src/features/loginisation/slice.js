import { createSlice } from "@reduxjs/toolkit";
import { loginThunk } from "./operations";

const initialState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
};

const loginisationSlice = createSlice({
  name: "loginisation",
  initialState,
  reducers: {
    setLoginisationToken: (state, action) => {
      state.token = action.payload;
    },
    clearLoginisation: () => initialState,
  },
  extraReducers: (builder) =>
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        const { id, name } = action.payload.user;
        state.user = { id, name };
        // state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      }),
});

export const { clearLoginisation, setLoginisationToken } = loginisationSlice.actions;
export default loginisationSlice.reducer;
