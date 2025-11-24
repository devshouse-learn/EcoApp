import React from 'react';
import { useAuth } from './context/AuthContext';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import DailyTracker from './components/DailyTracker';
import BarcodeScanner from './components/BarcodeScanner';
import Challenges from './components/Challenges';
import Rewards from './components/Rewards';
import RecyclingMap from './components/RecyclingMap';
import './App.css';

const App = () => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = React.useState('dashboard');

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando EcoApp...</p>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="app">
      <Navbar />
      
      <div className="app-container">
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Dashboard
            </button>
            <button
              className={`nav-item ${activeTab === 'tracker' ? 'active' : ''}`}
              onClick={() => setActiveTab('tracker')}
            >
              📈 Consumo Diario
            </button>
            <button
              className={`nav-item ${activeTab === 'scanner' ? 'active' : ''}`}
              onClick={() => setActiveTab('scanner')}
            >
              🔍 Escanear Producto
            </button>
            <button
              className={`nav-item ${activeTab === 'challenges' ? 'active' : ''}`}
              onClick={() => setActiveTab('challenges')}
            >
              🎯 Desafíos
            </button>
            <button
              className={`nav-item ${activeTab === 'rewards' ? 'active' : ''}`}
              onClick={() => setActiveTab('rewards')}
            >
              🎁 Tienda de Recompensas
            </button>
            <button
              className={`nav-item ${activeTab === 'recycling-map' ? 'active' : ''}`}
              onClick={() => setActiveTab('recycling-map')}
            >
              🗺️ Centros de Reciclaje
            </button>
          </nav>
        </aside>

        <main className="main-content">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'tracker' && <DailyTracker />}
          {activeTab === 'scanner' && <BarcodeScanner />}
          {activeTab === 'challenges' && <Challenges />}
          {activeTab === 'rewards' && <Rewards />}
          {activeTab === 'recycling-map' && <RecyclingMap />}
        </main>
      </div>
    </div>
  );
};

export default App;
