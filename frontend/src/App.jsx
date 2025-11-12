/**
 * Main App Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layout Components
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

// Public Components
import Calculator from './components/Calculator/Calculator';

// Auth Components
import AdminLogin from './components/Auth/AdminLogin';

// Admin Components
import AdminLayout from './components/Admin/AdminLayout';
import Dashboard from './components/Admin/Dashboard';
import StrainerTypesList from './components/Admin/StrainerTypes/StrainerTypesList';
import StrainersList from './components/Admin/Strainers/StrainersList';
import StrainerSizesList from './components/Admin/StrainerSizes/StrainerSizesList';
import ScreenTypesList from './components/Admin/ScreenTypes/ScreenTypesList';
import SettingsForm from './components/Admin/Settings/SettingsForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <div className="container mx-auto px-4 py-8">
                  <Calculator />
                </div>
                <Footer />
              </>
            }
          />

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <Routes>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="strainer-types" element={<StrainerTypesList />} />
                    <Route path="strainers" element={<StrainersList />} />
                    <Route path="strainer-sizes" element={<StrainerSizesList />} />
                    <Route path="screen-types" element={<ScreenTypesList />} />
                    <Route path="settings" element={<SettingsForm />} />
                  </Routes>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
