import { useDispatch, useSelector } from "react-redux";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
} from "@mui/material";
import { hideSessionWarning } from "../slice";
import { armSessionTimers, refreshAccessTokenThunk } from "../operations";
import { selectSessionWarning, selectIsRefreshing } from "../selectors";
import { setLoginisationToken } from "../../loginisation/slice";

export default function SessionExtendModal() {
  const dispatch = useDispatch();
  // використовуємо правильні селектори
  const open = useSelector(selectSessionWarning);
  const isRefreshing = useSelector(selectIsRefreshing);

  const handleExtend = async () => {
    try {
			await dispatch(refreshAccessTokenThunk())
        .unwrap()
        .then((newToken) => {
          dispatch(setLoginisationToken(newToken)); // 🔑 оновлюємо loginisation
          dispatch(armSessionTimers());
        });
		} catch {
      // якщо провал — logoutThunk спрацює у санці
    }
  };

  const handleClose = () => {
    dispatch(hideSessionWarning());
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle className="font-semibold">
        Сесія скоро завершиться
      </DialogTitle>
      <DialogContent className="text-sm text-gray-600">
        Ваша сесія спливе за 3 хвилини. Продовжити?
      </DialogContent>
      <DialogActions className="p-4">
        <Button
          onClick={handleClose}
          variant="outlined"
        >
          Пізніше
        </Button>
        <Button
          onClick={handleExtend}
          variant="contained"
          disabled={isRefreshing} // лише «Продовжити» блокуємо під час запиту
        >
          {isRefreshing ? <CircularProgress size={20} /> : "Продовжити сесію"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
