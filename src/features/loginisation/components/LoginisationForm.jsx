import { TextField, Button, Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginThunk } from "../operations";
import { selectIsLoading, selectError } from "../selectors";
import toast from "react-hot-toast";

export default function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(loginThunk(data))
      .unwrap()
      .then(() => {
        toast.success("Login successful");
        navigate("/dashboard"); // ← редірект після логіну
      })
      .catch((e) => toast.error(e));
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <TextField
        label="Email"
        variant="outlined"
        type="email"
        {...register("email", {
          required: "Email is required",
          pattern: { value: /^\S+@\S+$/, message: "Invalid email" },
        })}
        error={!!errors.email}
        helperText={errors.email?.message}
        fullWidth
      />

      <TextField
        label="Password"
        variant="outlined"
        type="password"
        {...register("password", {
          required: "Password is required",
          minLength: { value: 6, message: "Min 6 chars" },
        })}
        error={!!errors.password}
        helperText={errors.password?.message}
        fullWidth
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={isLoading}
        className="mt-2"
      >
        {isLoading ? "Logging in…" : "Login"}
      </Button>

      <p className="text-center text-sm mt-2">
        Don’t have an account?{" "}
        <Link to="/register" className="text-blue-600 hover:underline">
          Register
        </Link>
      </p>
    </Box>
  );
}
