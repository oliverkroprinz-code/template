// src/App.tsx - AKTUALISIERT mit Admin-Routen
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
// CustomerManagement importieren
import CustomerManagement from './components/Admin/CustomerManagement';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return user ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
    return (
        <Router>
            <AuthProvider>
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: '#363636',
                            color: '#fff',
                        },
                    }}
                />
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Layout><HomePage /></Layout>} />
                    <Route path="/login" element={<Layout><LoginPage /></Layout>} />
                    <Route path="/register" element={<Layout><RegisterPage /></Layout>} />

                    {/* Protected Routes - für alle eingeloggten User */}
                    <Route
                        path="/dashboard"
                        element={
                            <PrivateRoute>
                                <Layout><DashboardPage /></Layout>
                            </PrivateRoute>
                        }
                    />

                    {/* Dashboard mit Kunden-ID (für Admin-Ansicht anderer Kunden) */}
                    <Route
                        path="/dashboard/:customerId"
                        element={
                            <PrivateRoute>
                                <Layout><DashboardPage /></Layout>
                            </PrivateRoute>
                        }
                    />

                    {/* Admin Route - Kundenverwaltung */}
                    <Route
                        path="/admin/customers"
                        element={
                            <PrivateRoute>
                                <Layout><CustomerManagement /></Layout>
                            </PrivateRoute>
                        }
                    />

                    {/* Admin Route - Kundenverwaltung mit ID (Detailansicht) */}
                    <Route
                        path="/admin/customers/:customerId"
                        element={
                            <PrivateRoute>
                                <Layout><CustomerManagement /></Layout>
                            </PrivateRoute>
                        }
                    />

                    {/* Fallback Route */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
};

export default App;