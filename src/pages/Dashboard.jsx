import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import RightToolbar from '../components/RightToolbar';

export default function Dashboard() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen w-full bg-vichar-bg text-vichar-text overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative w-full h-full bg-vichar-bg overflow-hidden shadow-2xl z-10">
        <Outlet />
      </div>

      {/* Right Toolbar */}
      <RightToolbar />
    </div>
  );
}
