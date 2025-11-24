import React, { useState } from 'react';
import { useEcoData } from '../context/EcoDataContext';
import { useAuth } from '../context/AuthContext';
import './Rewards.css';

const REWARDS_STORE = [
  {
    id: 1,
    titulo: '🎟️ Cupón 10% Ecomarket',
    descripcion: 'Descuento en tu tienda ecológica favorita',
    precio: 100,
    icono: '🎟️'
  },
  {
    id: 2,
    titulo: '🌳 Plantar un árbol',
    descripcion: 'Nuestro equipo plantará un árbol en tu nombre',
    precio: 200,
    icono: '🌳'
  },
  {
    id: 3,
    titulo: '📚 Guía de Sostenibilidad',
    descripcion: 'Libro digital con 100 tips ecológicos',
    precio: 150,
    icono: '📚'
  },
  {
    id: 4,
    titulo: '🎒 Mochila Ecológica',
    descripcion: 'Mochila hecha de materiales reciclados',
    precio: 300,
    icono: '🎒'
  },
  {
    id: 5,
    titulo: '💧 Botella Reutilizable',
    descripcion: 'Botella de acero inoxidable de 500ml',
    precio: 250,
    icono: '💧'
  },
  {
    id: 6,
    titulo: '🍃 Kit de Semillas',
    descripcion: 'Kit para cultivar 5 plantas en casa',
    precio: 180,
    icono: '🍃'
  },
  {
    id: 7,
    titulo: '🏅 Insignia Platino',
    descripcion: 'Recibe una insignia digital exclusiva',
    precio: 50,
    icono: '🏅'
  },
  {
    id: 8,
    titulo: '🎁 Paquete Sorpresa Eco',
    descripcion: 'Sorpresa con 3 productos ecológicos',
    precio: 400,
    icono: '🎁'
  }
];

const Rewards = () => {
  const { rewards, unlockReward, ecoScore } = useEcoData();
  const { updateUserScore } = useAuth();
  const [selectedReward, setSelectedReward] = useState(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [error, setError] = useState('');

  const isRedeemed = (rewardId) => {
    return rewards.some(r => r.id === rewardId);
  };

  const handleRedeem = (reward) => {
    if (ecoScore < reward.precio) {
      setError(`Necesitas ${reward.precio} puntos. Tienes ${ecoScore}`);
      setTimeout(() => setError(''), 3000);
      return;
    }
    setSelectedReward(reward);
    setConfirmDialogOpen(true);
  };

  const confirmRedeem = () => {
    if (selectedReward) {
      unlockReward(selectedReward);
      const newScore = ecoScore - selectedReward.precio;
      updateUserScore(newScore);
      setConfirmDialogOpen(false);
      setTimeout(() => setSelectedReward(null), 500);
    }
  };

  return (
    <div className="rewards">
      <div className="rewards-header">
        <div>
          <h2>🎁 Tienda de Recompensas</h2>
          <p>Canjea tus puntos ecológicos por increíbles premios</p>
        </div>
        <div className="points-display">
          <div className="points-card">
            <p className="points-label">Puntos Disponibles</p>
            <p className="points-value">{ecoScore}</p>
          </div>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="rewards-grid">
        {REWARDS_STORE.map((reward) => {
          const redeemed = isRedeemed(reward.id);
          const canAfford = ecoScore >= reward.precio;

          return (
            <div
              key={reward.id}
              className={`reward-card ${redeemed ? 'redeemed' : ''} ${!canAfford ? 'locked' : ''}`}
            >
              <div className="reward-icon">{reward.icono}</div>
              
              <div className="reward-content">
                <h3>{reward.titulo}</h3>
                <p className="reward-desc">{reward.descripcion}</p>
              </div>

              <div className="reward-footer">
                <span className="reward-price">
                  ⭐ {reward.precio} pts
                </span>
              </div>

              {redeemed ? (
                <div className="reward-redeemed">
                  <span className="checkmark">✓</span>
                  <p>Canjeado</p>
                </div>
              ) : (
                <button
                  className={`btn btn-redeem ${!canAfford ? 'disabled' : ''}`}
                  onClick={() => handleRedeem(reward)}
                  disabled={!canAfford}
                >
                  {canAfford ? 'Canjear' : 'Insuficientes puntos'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="redeemed-rewards">
        <h3>🎉 Mis Recompensas Canjeadas ({rewards.length})</h3>
        {rewards.length === 0 ? (
          <p className="empty-state">
            Aún no has canjeado ninguna recompensa. ¡Completa desafíos para ganar puntos!
          </p>
        ) : (
          <div className="redeemed-list">
            {rewards.map((reward) => (
              <div key={reward.id} className="redeemed-item">
                <span className="item-icon">{reward.icono}</span>
                <div className="item-info">
                  <p className="item-title">{reward.titulo}</p>
                  <p className="item-date">
                    {new Date(reward.unlockedAt).toLocaleDateString('es-ES')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {confirmDialogOpen && selectedReward && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Confirmar Canje</h3>
              <button
                className="btn-close"
                onClick={() => setConfirmDialogOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <p className="modal-icon">{selectedReward.icono}</p>
              <h4>{selectedReward.titulo}</h4>
              <p>{selectedReward.descripcion}</p>
              <div className="cost-info">
                <p>Costo: <span className="cost-price">⭐ {selectedReward.precio} puntos</span></p>
                <p>Saldo después: <span className="new-balance">⭐ {ecoScore - selectedReward.precio} puntos</span></p>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setConfirmDialogOpen(false)}
              >
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={confirmRedeem}
              >
                Canjear Ahora
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rewards;
