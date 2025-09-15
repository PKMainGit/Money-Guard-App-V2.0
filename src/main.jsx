import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import App from "./App";
import { store } from "./app/store";

// 👉 імпортуємо функцію, яка підключає інтерсептори
import { attachStoreToApi } from "./services/api";
import { selectSessionToken } from "./features/refreshSession/selectors";
import { refreshAccessTokenThunk } from "./features/refreshSession/operations";
import { logoutThunk } from "./features/logout/operations";

// ✅ підключаємо інтерсептори вже після створення store
attachStoreToApi(store, {
  selectSessionToken,
  refreshAccessTokenThunk,
  logoutThunk,
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
);
