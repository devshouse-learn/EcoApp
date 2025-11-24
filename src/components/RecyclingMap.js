import React, { useState, useEffect } from 'react';
import {
  RECYCLING_CENTERS,
  calcularDistancia,
  estimarTiempoViaje,
  generarRutaGoogleMaps,
  obtenerCentroMasCercano,
  obtenerCentrosCercanos
} from '../data/recyclingCenters';
import './RecyclingMap.css';

const RecyclingMap = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [centros, setCentros] = useState(RECYCLING_CENTERS);
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [filtro, setFiltro] = useState('todos');
  const [tipoFiltro, setTipoFiltro] = useState('plástico');
  const [radioBusqueda, setRadioBusqueda] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Obtener ubicación del usuario
  useEffect(() => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          actualizarDistancias(latitude, longitude);
          setLoading(false);
        },
        () => {
          // Ubicación por defecto: Centro de Ibagué
          const defaultLat = 5.4315;
          const defaultLng = -75.2302;
          setUserLocation({ lat: defaultLat, lng: defaultLng });
          actualizarDistancias(defaultLat, defaultLng);
          setError('Usando ubicación por defecto de Ibagué');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocalización no disponible');
      setLoading(false);
    }
  }, []);

  // Actualizar distancias a todos los centros
  const actualizarDistancias = (userLat, userLng) => {
    const centrosActualizados = RECYCLING_CENTERS.map(centro => ({
      ...centro,
      distancia: parseFloat(calcularDistancia(userLat, userLng, centro.lat, centro.lng)),
      tiempo: estimarTiempoViaje(calcularDistancia(userLat, userLng, centro.lat, centro.lng))
    }));
    setCentros(centrosActualizados);
  };

  // Filtrar centros según criterios
  const centrosFiltrados = () => {
    let resultado = [...centros];

    if (filtro === 'cercanos') {
      resultado = resultado.filter(c => c.distancia <= radioBusqueda);
    } else if (filtro === 'tipo') {
      resultado = resultado.filter(c => c.tiposAceptados.includes(tipoFiltro));
    }

    return resultado.sort((a, b) => a.distancia - b.distancia);
  };

  const centrosVisibles = centrosFiltrados();
  const centroMasCercano = centros.length > 0 ? centros.reduce((prev, current) => 
    (prev.distancia < current.distancia) ? prev : current
  ) : null;

  const tiposUnicosCentros = [...new Set(RECYCLING_CENTERS.flatMap(c => c.tiposAceptados))];

  return (
    <div className="recycling-map-container">
      <div className="map-header">
        <h2>🗺️ Centros de Reciclaje en Ibagué</h2>
        <p>Encuentra el centro de reciclaje más cercano a tu ubicación</p>
      </div>

      {/* Estado de Ubicación */}
      <div className="location-status">
        {loading ? (
          <div className="status-item loading">
            ⏳ Obteniendo tu ubicación...
          </div>
        ) : userLocation ? (
          <div className="status-item success">
            ✅ Ubicación obtenida: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
          </div>
        ) : (
          <div className="status-item error">
            ⚠️ {error || 'Ubicación no disponible'}
          </div>
        )}
      </div>

      {/* Centro Más Cercano */}
      {centroMasCercano && (
        <div className="nearest-center-card">
          <div className="card-icon">📍</div>
          <div className="card-content">
            <h3>Centro Más Cercano</h3>
            <p className="center-name">{centroMasCercano.nombre}</p>
            <div className="distance-info">
              <span className="distance">📏 {centroMasCercano.distancia} km</span>
              <span className="time">⏱️ {centroMasCercano.tiempo} min</span>
            </div>
          </div>
          <button
            className="btn btn-navigate"
            onClick={() => window.open(generarRutaGoogleMaps(
              userLocation.lat,
              userLocation.lng,
              centroMasCercano.lat,
              centroMasCercano.lng
            ), '_blank')}
          >
            Ir Ahora
          </button>
        </div>
      )}

      {/* Filtros */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Filtro:</label>
          <select value={filtro} onChange={(e) => setFiltro(e.target.value)} className="filter-select">
            <option value="todos">Todos los Centros</option>
            <option value="cercanos">Cercanos a mí</option>
            <option value="tipo">Por Tipo de Residuo</option>
          </select>
        </div>

        {filtro === 'cercanos' && (
          <div className="filter-group">
            <label>Radio de Búsqueda:</label>
            <div className="radio-slider">
              <input
                type="range"
                min="0.5"
                max="20"
                step="0.5"
                value={radioBusqueda}
                onChange={(e) => setRadioBusqueda(parseFloat(e.target.value))}
              />
              <span className="radio-value">{radioBusqueda} km</span>
            </div>
          </div>
        )}

        {filtro === 'tipo' && (
          <div className="filter-group">
            <label>Tipo de Residuo:</label>
            <select value={tipoFiltro} onChange={(e) => setTipoFiltro(e.target.value)} className="filter-select">
              {tiposUnicosCentros.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Lista de Centros */}
      <div className="centers-list">
        <h3>
          {filtro === 'todos' && `Todos los Centros (${centrosVisibles.length})`}
          {filtro === 'cercanos' && `Centros Cercanos - ${radioBusqueda} km (${centrosVisibles.length})`}
          {filtro === 'tipo' && `Centros que aceptan ${tipoFiltro} (${centrosVisibles.length})`}
        </h3>

        {centrosVisibles.length === 0 ? (
          <div className="no-results">
            <p>❌ No se encontraron centros con los criterios seleccionados</p>
            {filtro === 'cercanos' && (
              <p className="hint">Intenta aumentar el radio de búsqueda</p>
            )}
          </div>
        ) : (
          <div className="centers-grid">
            {centrosVisibles.map((centro) => (
              <div
                key={centro.id}
                className={`center-card ${selectedCenter?.id === centro.id ? 'selected' : ''}`}
                onClick={() => setSelectedCenter(centro)}
              >
                <div className="card-header">
                  <span className="card-icon">{centro.imagen}</span>
                  <h4>{centro.nombre}</h4>
                </div>

                <div className="card-info">
                  <p className="address">📍 {centro.direccion}</p>
                </div>

                <div className="card-actions">
                  <button
                    className="btn btn-small btn-route"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(generarRutaGoogleMaps(
                        userLocation?.lat || 5.4315,
                        userLocation?.lng || -75.2302,
                        centro.lat,
                        centro.lng
                      ), '_blank');
                    }}
                  >
                    🚗 Ir Ahora
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de Detalles */}
      {selectedCenter && (
        <div className="modal-overlay" onClick={() => setSelectedCenter(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCenter(null)}>✕</button>

            <div className="modal-header">
              <span className="modal-icon">{selectedCenter.imagen}</span>
              <h2>{selectedCenter.nombre}</h2>
            </div>

            <div className="modal-body">
              <div className="info-section">
                <h4>📍 Ubicación</h4>
                <p>{selectedCenter.direccion}</p>
                <p className="coordinates">
                  Coordenadas: {selectedCenter.lat.toFixed(4)}, {selectedCenter.lng.toFixed(4)}
                </p>
              </div>

              <div className="modal-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => window.open(generarRutaGoogleMaps(
                    userLocation?.lat || 5.4315,
                    userLocation?.lng || -75.2302,
                    selectedCenter.lat,
                    selectedCenter.lng
                  ), '_blank')}
                >
                  📍 Ver Ruta en Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecyclingMap;
