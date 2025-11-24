import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { EcoDataProvider } from './context/EcoDataContext';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <EcoDataProvider>
        <App />
      </EcoDataProvider>
    </AuthProvider>
  </React.StrictMode>
);
