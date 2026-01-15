import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TenantProvider, useTenant } from './contexts/TenantContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
import { authService } from './services/authService';


const LeadsModule = React.lazy(() => import('./modules/LeadsModule'));
const CallLogsModule = React.lazy(() => import('./modules/CallLogsModule'));
const Settings = React.lazy(() => import('./components/Settings'));

function AppContent() {
  const { user, isAuthenticated, loading } = useAuth();
  const { currentTenant } = useTenant();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="app-container">
      <Header />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route 
              path="/leads" 
              element={
                <React.Suspense fallback={<LoadingSpinner />}>
                  <LeadsModule />
                </React.Suspense>
              } 
            />
            <Route 
              path="/call-logs" 
              element={
                <React.Suspense fallback={<LoadingSpinner />}>
                  <CallLogsModule />
                </React.Suspense>
              } 
            />
            <Route 
              path="/settings" 
              element={
                user.role === 'admin' ? (
                  <React.Suspense fallback={<LoadingSpinner />}>
                    <Settings />
                  </React.Suspense>
                ) : <Navigate to="/" replace />
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <TenantProvider>
        <Router>
          <AppContent />
        </Router>
      </TenantProvider>
    </AuthProvider>
  );
}

export default App;