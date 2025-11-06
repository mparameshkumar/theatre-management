import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';

// Loading component
const Loading = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

export default function App() {
  const location = useLocation();
  const hideNav = location.pathname === '/login';
  
  return (
    <div className="min-h-screen">
      {!hideNav && <NavBar />}
      <div className="container mx-auto p-4">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
}
