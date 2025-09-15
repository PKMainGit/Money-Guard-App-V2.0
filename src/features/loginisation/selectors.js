export const selectIsLoading = (state) => state.loginisation.isLoading;
export const selectError = (state) => state.loginisation.error;
export const selectUser = (state) => state.loginisation.user;
// export const selectToken = (state) => state.loginisation.accessToken;
export const selectIsAuthenticated = (state) =>
  Boolean(state.loginisation.token);