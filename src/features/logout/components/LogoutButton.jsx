import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutThunk } from "../operations";
import toast from "react-hot-toast";

export default function LogoutButton() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.logout);

  const handleLogout = async () => {
    const result = await dispatch(logoutThunk());
    if (logoutThunk.fulfilled.match(result)) {
      toast.success("Ви успішно вийшли з акаунту");
      navigate("/login");
    } else {
      toast.error(result.payload || "Помилка логауту");
    }
  };

  return (
    <Button
      variant="contained"
      color="primary"
      onClick={handleLogout}
      disabled={isLoading}
      className="mt-4"
    >
      {isLoading ? "Вихід..." : "Вийти"}
    </Button>
  );
}
