import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Box, Button, TextField } from "@mui/material";
import { changePassword } from "../operations";
import { useSearchParams } from "react-router-dom";
import { selectIsLoading } from "../selectors"; // ← новий селектор

export default function ResetPasswordForm() {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);
  const [params] = useSearchParams();
  const token = params.get("token");

  const { register, handleSubmit } = useForm();

  const onSubmit = (data) =>
    dispatch(changePassword({ token, password: data.password }));

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-sm p-4 rounded-2xl shadow bg-white"
    >
      <TextField
        {...register("password", { required: "Password is required" })}
        label="New Password"
        type="password"
        fullWidth
        margin="normal"
      />
      <Button
        type="submit"
        variant="contained"
        disabled={isLoading}
        fullWidth
        className="mt-4"
      >
        Change password
      </Button>
    </Box>
  );
}
