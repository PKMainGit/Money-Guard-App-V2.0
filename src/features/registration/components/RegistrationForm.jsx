import { TextField, Button, Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerThunk } from "../operations";
import { selectIsLoading, selectError } from "../selectors";
import toast from "react-hot-toast";

export default function RegisterForm() {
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
    dispatch(registerThunk(data))
      .unwrap()
      .then(() => {
        toast.success("Registration successful");
        navigate("/dashboard");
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
        label="Name"
        variant="outlined"
        {...register("name", {
          required: "Name is required",
          minLength: { value: 2, message: "Min 2 chars" },
        })}
        error={!!errors.name}
        helperText={errors.name?.message}
        fullWidth
      />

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
        {isLoading ? "Registering…" : "Register"}
      </Button>

      {/* ✅ Нова кнопка для переходу на логін */}
      <Button
        component={Link}
        to="/login"
        variant="text"
        color="secondary"
        className="mt-1"
      >
        Already have an account? Sign In
      </Button>
    </Box>
  );
}
