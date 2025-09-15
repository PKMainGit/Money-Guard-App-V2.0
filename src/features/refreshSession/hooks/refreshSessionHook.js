import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { armSessionTimers, refreshAccessTokenThunk } from "../operations";
import { selectSessionToken } from "../selectors";

/**
 * Використовуй у кореневому App або в захищеному Layout:
 * - якщо є токен — ставимо таймери
 * - при перезавантаженні, коли access міг протухнути, пробуємо refresh по cookie
 */
export function useSessionLifecycle() {
  const dispatch = useDispatch();
  const token = useSelector(selectSessionToken);

  useEffect(() => {
    if (token) {
      dispatch(armSessionTimers());
    }
  }, [token, dispatch]);

  useEffect(() => {
    // На mount — пробуємо тягнути новий access за наявності refresh-cookie
    dispatch(refreshAccessTokenThunk())
      .unwrap()
      .then(() => dispatch(armSessionTimers()))
      .catch(() => {
        // якщо не вдалось — користувача перекине на логін через захист роутів
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
