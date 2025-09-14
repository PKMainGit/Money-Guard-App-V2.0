import { Routes, Route, Navigate } from "react-router-dom";
import LoginisationPage from "./features/loginisation/LoginisationPage";
import RegisterPage from './features/registration/RegistrationPage'
import PAGE from "./features/dashboard/PAGE";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginisationPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<PAGE />} />
    </Routes>
  );
}
