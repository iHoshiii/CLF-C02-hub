import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StudyHubPage } from './pages/StudyHubPage';
import { AdminPage } from './pages/AdminPage';

// Root router separating the public study hub ("/") from the standalone admin console ("/admin").
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudyHubPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
