import { Routes, Route } from 'react-router-dom'
import RegisterPage from './features/registration/RegistrationPage'
import PAGE from "./features/dashboard/PAGE";

export default function App() {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<PAGE />} />
    </Routes>
  );
}
