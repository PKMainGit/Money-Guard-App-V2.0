import { Container, Typography, Paper, Link as MuiLink } from "@mui/material";
import { Link } from "react-router-dom";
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
        <Typography variant="body2" className="mt-4 text-center">
          <MuiLink
            component={Link}
            to="/forgot-password"
            underline="hover"
            className="text-blue-600"
          >
            Forgot password?
          </MuiLink>
        </Typography>
      </Paper>
    </Container>
  );
}
