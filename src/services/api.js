// src/services/api.js
import axios from "axios";

export const moneyGuardAPI = axios.create({
  baseURL: import.meta.env.MGbyFRONTIO_API_URL || "http://localhost:3000/",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Функція, яка підключає інтерсептори ПІСЛЯ створення store
export const attachStoreToApi = (
  store,
  { selectSessionToken, refreshAccessTokenThunk, logoutThunk }
) => {
  // ---- REQUEST
  moneyGuardAPI.interceptors.request.use((config) => {
    const token = selectSessionToken(store.getState());
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  // ---- RESPONSE
  let isRefreshing = false;
  let queue = [];

  const runQueue = (err, token) => {
    queue.forEach(({ resolve, reject }) =>
      err ? reject(err) : resolve(token)
    );
    queue = [];
  };

  moneyGuardAPI.interceptors.response.use(
    (res) => res,
    async (error) => {
      const original = error.config;

      if (error?.response?.status === 401 && !original._retry) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            queue.push({
              resolve: (newToken) => {
                original.headers.Authorization = `Bearer ${newToken}`;
                resolve(moneyGuardAPI(original));
              },
              reject,
            });
          });
        }

        original._retry = true;
        isRefreshing = true;

        try {
          const action = await store.dispatch(refreshAccessTokenThunk());
          if (refreshAccessTokenThunk.fulfilled.match(action)) {
            const newToken = action.payload;
            runQueue(null, newToken);
            isRefreshing = false;
            original.headers.Authorization = `Bearer ${newToken}`;
            return moneyGuardAPI(original);
          }
          throw new Error("Refresh failed");
        } catch (err) {
          runQueue(err, null);
          isRefreshing = false;
          store.dispatch(logoutThunk());
          return Promise.reject(err);
        }
      }

      return Promise.reject(error);
    }
  );
};
