import { Routes, Route, Navigate } from "react-router-dom";
import LoginisationPage from "./features/loginisation/LoginisationPage";
import RegisterPage from './features/registration/RegistrationPage'
import PAGE from "./features/dashboard/PAGE";
import ForgotPasswordPage from "./features/resetPassword/ForgotPasswordPage";
import ResetPasswordPage from "./features/resetPassword/ResetPasswordPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginisationPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<PAGE />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
    </Routes>
  );
}
