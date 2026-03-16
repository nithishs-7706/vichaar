import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import CommunityPage from './pages/CommunityPage';
import AskPage from './pages/AskPage';
import MessagesPage from './pages/MessagesPage';
import NavigosPage from './pages/NavigosPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={
            <DataProvider>
              <Dashboard />
            </DataProvider>
          }>
            <Route index element={<Navigate to="/dashboard/community" replace />} />
            <Route path="community" element={<CommunityPage />} />
            <Route path="ask" element={<AskPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="navigos" element={<NavigosPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
