import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { UserDashboardShell } from './pages/UserDashboardShell';
import { AdminDashboardShell } from './pages/AdminDashboardShell';

// Root application router with "/" (User Dashboard) and "/admin" (Admin Dashboard).
export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<UserDashboardShell />} />
          <Route path="/admin" element={<AdminDashboardShell />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
