import { Container, Typography, Paper } from "@mui/material";
import HelloWorld from "./components/HelloWorld";

export default function RegisterPage() {
  return (
    <Container
      maxWidth="sm"
      className="flex justify-center items-center min-h-screen"
    >
        <HelloWorld />
    </Container>
  );
}
