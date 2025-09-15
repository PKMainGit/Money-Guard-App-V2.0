export const selectSessionToken = (state) => state.refreshSession.token;
export const selectIsRefreshing = (state) => state.refreshSession.isRefreshing;
export const selectSessionWarning = (state) => state.refreshSession.sessionWarning;
export const selectSessionError = (state) => state.refreshSession.error;
export const selectIsAuthenticated = (state) => Boolean(state.refreshSession.token);
export const selectAutoRefreshEnabled = (state) => state.refreshSession.autoRefreshEnabled;