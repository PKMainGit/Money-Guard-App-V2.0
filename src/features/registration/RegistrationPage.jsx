import { Container, Typography, Paper } from "@mui/material";
import RegisterForm from "./components/RegistrationForm";

export default function RegisterPage() {
  return (
    <Container
      maxWidth="sm"
      className="flex justify-center items-center min-h-screen"
    >
      <Paper elevation={3} className="w-full p-6">
        <Typography
          variant="h5"
          component="h1"
          className="mb-4 text-center font-bold"
        >
          Create an Account
        </Typography>
        <RegisterForm />
      </Paper>
    </Container>
  );
}
