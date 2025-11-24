import React, { useState } from 'react';
import { useEcoData } from '../context/EcoDataContext';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { getStatistics, recycledItems, completedChallenges, rewards } = useEcoData();
  const { user } = useAuth();
  const stats = getStatistics();
  const [selectedTab, setSelectedTab] = useState('overview');

  const getLevelInfo = (level) => {
    const levels = {
      1: { name: 'Principiante', color: '#95a5a6', emoji: '🌱' },
      2: { name: 'Aprendiz', color: '#3498db', emoji: '🌿' },
      3: { name: 'Dedicado', color: '#2ecc71', emoji: '🌳' },
      4: { name: 'Experto', color: '#f39c12', emoji: '🏆' },
      5: { name: 'Maestro', color: '#e74c3c', emoji: '👑' }
    };
    return levels[Math.min(level, 5)];
  };

  const levelInfo = getLevelInfo(user?.level || 1);

  const nextLevelPoints = user?.level ? (user.level * 100) : 100;
  const currentLevelStart = user?.level ? ((user.level - 1) * 100) : 0;
  const progressPercent = ((user?.ecoScore || 0 - currentLevelStart) / (nextLevelPoints - currentLevelStart)) * 100;

  return (
    <div className="dashboard">
      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-level">
            <span className="level-emoji">{levelInfo.emoji}</span>
            <div className="level-info">
              <p className="level-name">{levelInfo.name}</p>
              <p className="level-number">Nivel {user?.level || 1}</p>
            </div>
          </div>
          <div className="profile-name">
            <h2>{user?.name}</h2>
            {user?.isGuest && <span className="guest-badge">👤 Invitado</span>}
          </div>
        </div>

        <div className="progress-section">
          <p className="progress-label">Progreso al próximo nivel</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min(progressPercent, 100)}%` }}></div>
          </div>
          <p className="progress-text">
            {user?.ecoScore || 0} / {nextLevelPoints} puntos
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab-btn ${selectedTab === 'overview' ? 'active' : ''}`}
          onClick={() => setSelectedTab('overview')}
        >
          📊 Resumen
        </button>
        <button
          className={`tab-btn ${selectedTab === 'stats' ? 'active' : ''}`}
          onClick={() => setSelectedTab('stats')}
        >
          📈 Estadísticas
        </button>
        <button
          className={`tab-btn ${selectedTab === 'history' ? 'active' : ''}`}
          onClick={() => setSelectedTab('history')}
        >
          📋 Historial
        </button>
      </div>

      {/* Overview Tab */}
      {selectedTab === 'overview' && (
        <div className="tab-content overview-tab">
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-emoji">♻️</span>
              <p className="stat-title">Productos Reciclados</p>
              <p className="stat-number">{recycledItems.length}</p>
              <p className="stat-points">+{stats.recycling.pointsEarned} pts</p>
            </div>

            <div className="stat-box">
              <span className="stat-emoji">🎯</span>
              <p className="stat-title">Desafíos Completados</p>
              <p className="stat-number">{completedChallenges.length}</p>
              <p className="stat-points">+{stats.challenges.pointsEarned} pts</p>
            </div>

            <div className="stat-box">
              <span className="stat-emoji">🎁</span>
              <p className="stat-title">Recompensas Canjeadas</p>
              <p className="stat-number">{rewards.length}</p>
              <p className="stat-points">Coleccionar más</p>
            </div>

            <div className="stat-box">
              <span className="stat-emoji">🌍</span>
              <p className="stat-title">Huella de Carbono (Mes)</p>
              <p className="stat-number">{stats.month.totalCarbonFootprint}</p>
              <p className="stat-points">kg CO₂</p>
            </div>
          </div>

          <div className="achievements-section">
            <h3>🏆 Logros del Mes</h3>
            <div className="achievements-list">
              {recycledItems.length >= 5 && (
                <div className="achievement">
                  <span>♻️</span>
                  <p>5+ Productos Reciclados</p>
                </div>
              )}
              {completedChallenges.length >= 3 && (
                <div className="achievement">
                  <span>🎯</span>
                  <p>3+ Desafíos Completados</p>
                </div>
              )}
              {stats.month.totalCarbonFootprint < 50 && (
                <div className="achievement">
                  <span>🌱</span>
                  <p>Baja Huella de Carbono</p>
                </div>
              )}
              {recycledItems.length === 0 && completedChallenges.length === 0 && (
                <p className="no-achievements">
                  Completa desafíos y recicla para desbloquear logros
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stats Tab */}
      {selectedTab === 'stats' && (
        <div className="tab-content stats-tab">
          <div className="stats-comparison">
            <h3>Consumo Hoy</h3>
            <div className="comparison-grid">
              <div className="comparison-item">
                <p className="comparison-label">🔺 Plástico</p>
                <p className="comparison-value">{stats.today.plastic} kg</p>
              </div>
              <div className="comparison-item">
                <p className="comparison-label">💧 Agua</p>
                <p className="comparison-value">{stats.today.water} L</p>
              </div>
              <div className="comparison-item">
                <p className="comparison-label">⚡ Energía</p>
                <p className="comparison-value">{stats.today.energy} kWh</p>
              </div>
            </div>
          </div>

          <div className="stats-comparison">
            <h3>Consumo Este Mes</h3>
            <div className="comparison-grid">
              <div className="comparison-item">
                <p className="comparison-label">🔺 Plástico</p>
                <p className="comparison-value">{stats.month.plastic} kg</p>
              </div>
              <div className="comparison-item">
                <p className="comparison-label">💧 Agua</p>
                <p className="comparison-value">{stats.month.water} L</p>
              </div>
              <div className="comparison-item">
                <p className="comparison-label">⚡ Energía</p>
                <p className="comparison-value">{stats.month.energy} kWh</p>
              </div>
              <div className="comparison-item carbon">
                <p className="comparison-label">🌍 Huella de Carbono</p>
                <p className="comparison-value">{stats.month.totalCarbonFootprint} kg CO₂</p>
              </div>
            </div>
          </div>

          <div className="tips-section">
            <h3>💡 Tips para Reducir tu Huella</h3>
            <div className="tips-list">
              <div className="tip">
                <p>🚴 Usa transporte eco-amigable en lugar de carro</p>
              </div>
              <div className="tip">
                <p>🍃 Consume productos locales y de temporada</p>
              </div>
              <div className="tip">
                <p>💡 Apaga luces y aparatos que no uses</p>
              </div>
              <div className="tip">
                <p>♻️ Compra productos con empaques reciclables</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* History Tab */}
      {selectedTab === 'history' && (
        <div className="tab-content history-tab">
          <div className="history-section">
            <h3>♻️ Últimos Productos Reciclados</h3>
            {recycledItems.length === 0 ? (
              <p className="no-items">No hay productos reciclados aún</p>
            ) : (
              <div className="items-list">
                {recycledItems.slice(-5).reverse().map((item, idx) => (
                  <div key={idx} className="history-item">
                    <span className="item-emoji">🔹</span>
                    <div className="item-details">
                      <p className="item-name">{item.nombre}</p>
                      <p className="item-date">
                        {new Date(item.timestamp).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <span className="item-points">+{item.puntos}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="history-section">
            <h3>🎯 Desafíos Completados</h3>
            {completedChallenges.length === 0 ? (
              <p className="no-items">No hay desafíos completados aún</p>
            ) : (
              <div className="items-list">
                {completedChallenges.slice(-5).reverse().map((challenge, idx) => (
                  <div key={idx} className="history-item">
                    <span className="item-emoji">{challenge.icono}</span>
                    <div className="item-details">
                      <p className="item-name">{challenge.titulo}</p>
                      <p className="item-date">
                        {new Date(challenge.completedAt).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <span className="item-points">+{challenge.puntos}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
