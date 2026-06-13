import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './app/login/page';
import AstrologerDashboard from './app/dashboard/astrologer/page';
import ClientDashboard from './app/dashboard/client/page';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard/astrologer" element={<AstrologerDashboard />} />
        <Route path="/dashboard/client" element={<ClientDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
