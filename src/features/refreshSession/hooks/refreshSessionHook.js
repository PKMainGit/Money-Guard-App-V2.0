import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { armSessionTimers, refreshAccessTokenThunk } from "../operations";
import { selectSessionToken, selectAutoRefreshEnabled } from "../selectors";
import { setLoginisationToken } from "../../loginisation/slice"

/**
 * Використовуй у кореневому App або в захищеному Layout:
 * - якщо є токен — ставимо таймери
 * - при перезавантаженні, коли access міг протухнути, пробуємо refresh по cookie
 */
export function useSessionLifecycle() {
  const dispatch = useDispatch();
	const token = useSelector(selectSessionToken);
	const autoRefresh = useSelector(selectAutoRefreshEnabled);

  useEffect(() => {
    if (token) {
      dispatch(armSessionTimers());
    }
  }, [token, dispatch]);

  useEffect(() => {
    if (autoRefresh) {
      // пробуємо витягнути новий access за наявності refresh-cookie
			dispatch(refreshAccessTokenThunk())
        .unwrap()
        .then((newToken) => {
          dispatch(setLoginisationToken(newToken)); // 🔑 синхронізуємо loginisation
          dispatch(armSessionTimers());
        })

        .catch(() => {
          /* якщо не вдалось — користувач лишається на екрані логіну */
        });
    }
  }, [autoRefresh, dispatch]);
}
