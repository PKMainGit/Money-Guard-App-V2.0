import { Box, Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { sendResetEmail } from "../operations";
import { selectIsLoading } from "../selectors";

export default function ForgotPasswordForm() {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);

  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => dispatch(sendResetEmail(data));

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-sm p-4 rounded-2xl shadow bg-white"
    >
      <TextField
        {...register("email", { required: "Email is required" })}
        label="Email"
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
        Send reset link
      </Button>
    </Box>
  );
}
