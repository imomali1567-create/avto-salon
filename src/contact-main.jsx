import React from 'react';
import { createRoot } from 'react-dom/client';
import ContactPage from './pages/ContactPage';
import './App.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ContactPage />
  </React.StrictMode>
);
