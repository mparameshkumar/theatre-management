import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import Login from './pages/Login';
import Home from './pages/Home';
import CanteenDashboard from './pages/CanteenDashboard';
import Parking from './pages/Parking';

// Create router with future flags
const router = createBrowserRouter(
  [
    {
      path: '/login',
      element: (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <Login />
        </div>
      ),
    },
    {
      path: '/',
      element: <App />,
      children: [
        {
          index: true,
          element: <Navigate to="/home" replace />,
        },
        {
          path: 'home',
          element: <Home />,
        },
        {
          path: 'dashboard',
          element: <CanteenDashboard />,
        },
        {
          path: 'canteen/:id',
          element: <CanteenDashboard />,
        },
        {
          path: 'parking',
          element: <Parking />,
        },
      ],
    },
    {
      path: '*',
      element: (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-xl">Page not found</p>
          </div>
        </div>
      ),
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);

const root = createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
