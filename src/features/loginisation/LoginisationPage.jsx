import { Container, Typography, Paper } from "@mui/material";
import LoginForm from "./components/LoginisationForm";

export default function LoginisationPage() {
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
          Sign In
        </Typography>
        <LoginForm />
      </Paper>
    </Container>
  );
}
