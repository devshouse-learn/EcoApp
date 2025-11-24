import React, { useState } from 'react';
import { useEcoData } from '../context/EcoDataContext';
import { useAuth } from '../context/AuthContext';
import './Challenges.css';

const CHALLENGES = [
  {
    id: 1,
    titulo: '💧 Sin agua corriente',
    descripcion: 'Usa menos de 50L de agua en un día',
    puntos: 50,
    dificultad: 'Fácil',
    icono: '💧'
  },
  {
    id: 2,
    titulo: '🔺 Mes plástico cero',
    descripcion: 'No uses ningún producto con plástico durante un mes',
    puntos: 500,
    dificultad: 'Experto',
    icono: '🔺'
  },
  {
    id: 3,
    titulo: '⚡ Día de baja energía',
    descripcion: 'Consume menos de 1 kWh en un día',
    puntos: 75,
    dificultad: 'Medio',
    icono: '⚡'
  },
  {
    id: 4,
    titulo: '♻️ Reciclador comprometido',
    descripcion: 'Recicla 10 productos correctamente',
    puntos: 100,
    dificultad: 'Fácil',
    icono: '♻️'
  },
  {
    id: 5,
    titulo: '🌳 Plantador de árboles',
    descripcion: 'Reduce tu huella de carbono en 50%',
    puntos: 200,
    dificultad: 'Difícil',
    icono: '🌳'
  },
  {
    id: 6,
    titulo: '🚴 Semana eco-amigable',
    descripcion: 'Completa 5 desafíos diferentes',
    puntos: 300,
    dificultad: 'Medio',
    icono: '🚴'
  },
  {
    id: 7,
    titulo: '🎯 Maestro ecológico',
    descripcion: 'Completa 10 desafíos',
    puntos: 500,
    dificultad: 'Experto',
    icono: '🎯'
  },
  {
    id: 8,
    titulo: '👥 Influencer verde',
    descripcion: 'Invita a 3 amigos a usar EcoApp',
    puntos: 150,
    dificultad: 'Medio',
    icono: '👥'
  }
];

const Challenges = () => {
  const { completeChallenge, completedChallenges, ecoScore } = useEcoData();
  const { updateUserScore } = useAuth();
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

  const isCompleted = (challengeId) => {
    return completedChallenges.some(c => c.id === challengeId);
  };

  const handleCompleteChallenge = (challenge) => {
    setSelectedChallenge(challenge);
    setConfirmDialogOpen(true);
  };

  const confirmCompletion = () => {
    if (selectedChallenge) {
      completeChallenge(selectedChallenge);
      const newScore = ecoScore + selectedChallenge.puntos;
      updateUserScore(newScore);
      setConfirmDialogOpen(false);
      setTimeout(() => setSelectedChallenge(null), 500);
    }
  };

  const getDifficultyClass = (dificultad) => {
    return `difficulty ${dificultad.toLowerCase()}`;
  };

  return (
    <div className="challenges">
      <div className="challenges-header">
        <h2>🎯 Desafíos Ambientales</h2>
        <p>Completa desafíos para ganar puntos y mejorar tu puntuación ecológica</p>
      </div>

      <div className="challenges-grid">
        {CHALLENGES.map((challenge) => (
          <div
            key={challenge.id}
            className={`challenge-card ${isCompleted(challenge.id) ? 'completed' : ''}`}
          >
            <div className="challenge-icon">{challenge.icono}</div>
            
            <div className="challenge-content">
              <h3>{challenge.titulo}</h3>
              <p className="challenge-desc">{challenge.descripcion}</p>
              
              <div className="challenge-meta">
                <span className={getDifficultyClass(challenge.dificultad)}>
                  {challenge.dificultad}
                </span>
                <span className="points">+{challenge.puntos} pts</span>
              </div>
            </div>

            {isCompleted(challenge.id) ? (
              <div className="challenge-completed">
                <span className="checkmark">✓</span>
                <p>Completado</p>
              </div>
            ) : (
              <button
                className="btn btn-challenge"
                onClick={() => handleCompleteChallenge(challenge)}
              >
                Completar
              </button>
            )}
          </div>
        ))}
      </div>

      {confirmDialogOpen && selectedChallenge && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Confirmar Desafío Completado</h3>
              <button
                className="btn-close"
                onClick={() => setConfirmDialogOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <p className="modal-icon">{selectedChallenge.icono}</p>
              <h4>{selectedChallenge.titulo}</h4>
              <p>{selectedChallenge.descripcion}</p>
              <div className="reward-info">
                <p>Ganarás:</p>
                <p className="reward-points">+{selectedChallenge.puntos} puntos ecológicos</p>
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
                onClick={confirmCompletion}
              >
                Sí, lo completé
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Challenges;
