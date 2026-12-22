import React from 'react';
import { createRoot } from 'react-dom/client';
import AdminPage from './pages/AdminPage';
import './App.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AdminPage />
  </React.StrictMode>
);
