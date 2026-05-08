import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar, Sidebar } from '@/components';
import { Dashboard, Modules, Reports, FileDetails } from '@/pages';
import { useCoverageStore } from '@/store';
import { useEffect } from 'react';

function App() {
  const { isDarkMode } = useCoverageStore();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/modules" element={<Modules />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/details" element={<FileDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

