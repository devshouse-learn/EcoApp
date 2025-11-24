import React, { useState } from 'react';
import { useEcoData } from '../context/EcoDataContext';
import './DailyTracker.css';

const DailyTracker = () => {
  const { addDailyUsage, getStatistics } = useEcoData();
  const [formData, setFormData] = useState({
    plastic: '',
    water: '',
    energy: ''
  });
  const [submitted, setSubmitted] = useState(null);
  const [stats, setStats] = useState(getStatistics());

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.plastic) {
      addDailyUsage('plastic', parseFloat(formData.plastic));
      setSubmitted(`Registrado: ${formData.plastic} kg de plástico 🔺`);
    }
    if (formData.water) {
      addDailyUsage('water', parseFloat(formData.water));
      setSubmitted(`Registrado: ${formData.water} L de agua 💧`);
    }
    if (formData.energy) {
      addDailyUsage('energy', parseFloat(formData.energy));
      setSubmitted(`Registrado: ${formData.energy} kWh de energía ⚡`);
    }

    setFormData({ plastic: '', water: '', energy: '' });
    setStats(getStatistics());

    setTimeout(() => setSubmitted(null), 3000);
  };

  return (
    <div className="daily-tracker">
      <div className="tracker-card">
        <div className="card-header">
          <h2>📊 Registro Diario de Consumo</h2>
          <p>Ayuda a reducir tu huella de carbono</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="plastic">
              🔺 Plástico usado (kg)
            </label>
            <input
              id="plastic"
              type="number"
              name="plastic"
              placeholder="0.5"
              step="0.1"
              min="0"
              value={formData.plastic}
              onChange={handleChange}
            />
            <small>Botellas, bolsas, envases</small>
          </div>

          <div className="form-group">
            <label htmlFor="water">
              💧 Agua consumida (litros)
            </label>
            <input
              id="water"
              type="number"
              name="water"
              placeholder="2"
              step="0.1"
              min="0"
              value={formData.water}
              onChange={handleChange}
            />
            <small>Ducha, baño, bebida</small>
          </div>

          <div className="form-group">
            <label htmlFor="energy">
              ⚡ Energía consumida (kWh)
            </label>
            <input
              id="energy"
              type="number"
              name="energy"
              placeholder="0.5"
              step="0.1"
              min="0"
              value={formData.energy}
              onChange={handleChange}
            />
            <small>Luz, electrodomésticos</small>
          </div>

          <button type="submit" className="btn btn-submit">
            Registrar Consumo
          </button>
        </form>

        {submitted && (
          <div className="success-message">
            ✅ {submitted}
          </div>
        )}
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon">🔺</div>
          <div className="stat-content">
            <p className="stat-label">Plástico Hoy</p>
            <p className="stat-value">{stats.today.plastic} kg</p>
            <p className="stat-subtext">Mes: {stats.month.plastic} kg</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💧</div>
          <div className="stat-content">
            <p className="stat-label">Agua Hoy</p>
            <p className="stat-value">{stats.today.water} L</p>
            <p className="stat-subtext">Mes: {stats.month.water} L</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <p className="stat-label">Energía Hoy</p>
            <p className="stat-value">{stats.today.energy} kWh</p>
            <p className="stat-subtext">Mes: {stats.month.energy} kWh</p>
          </div>
        </div>

        <div className="stat-card carbon-footprint">
          <div className="stat-icon">🌍</div>
          <div className="stat-content">
            <p className="stat-label">Huella de Carbono</p>
            <p className="stat-value">{stats.month.totalCarbonFootprint} kg CO₂</p>
            <p className="stat-subtext">Este mes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyTracker;
