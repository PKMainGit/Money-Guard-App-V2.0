import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useSessionLifecycle } from "./features/refreshSession/hooks/refreshSessionHook";
import {
  selectIsAuthenticated,
} from "./features/loginisation/selectors";
import SessionExtendModal from "./features/refreshSession/components/SessionExtendModal";

import LoginisationPage from "./features/loginisation/LoginisationPage";
import RegisterPage from "./features/registration/RegistrationPage";
import PAGE from "./features/dashboard/PAGE";
import ForgotPasswordPage from "./features/resetPassword/ForgotPasswordPage";
import ResetPasswordPage from "./features/resetPassword/ResetPasswordPage";

export default function App() {
  useSessionLifecycle();
	const isAuth = useSelector(selectIsAuthenticated);

  return (
    <>
      <SessionExtendModal />

      <Routes>
        {/* публічні сторінки */}
        <Route path="/login" element={<LoginisationPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* приватні сторінки */}
        <Route
          path="/dashboard"
          element={isAuth ? <PAGE /> : <Navigate to="/login" replace />}
        />

        {/* редірект за замовчуванням */}
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}
