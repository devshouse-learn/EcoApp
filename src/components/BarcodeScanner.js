import React, { useState } from 'react';
import { useEcoData } from '../context/EcoDataContext';
import { useAuth } from '../context/AuthContext';
import { PRODUCTS_DATABASE, getBasketRecommendation } from '../data/products';
import './BarcodeScanner.css';

const BarcodeScanner = () => {
  const { addRecycledItem } = useEcoData();
  const { user, updateUserScore } = useAuth();
  const [barcode, setBarcode] = useState('');
  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState('');
  const [recycledSuccess, setRecycledSuccess] = useState(false);

  const handleBarcodeChange = (e) => {
    setBarcode(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!barcode.trim()) {
      setMessage('Por favor ingresa un código de barras');
      return;
    }

    const foundProduct = PRODUCTS_DATABASE.find(p => p.barcode === barcode);
    
    if (foundProduct) {
      setProduct(foundProduct);
      setMessage('');
      setRecycledSuccess(false);
    } else {
      setProduct(null);
      setMessage('⚠️ Producto no encontrado. Código: ' + barcode);
    }
  };

  const handleRecycled = () => {
    if (product) {
      addRecycledItem(product);
      const newScore = (user?.ecoScore || 0) + product.puntos;
      updateUserScore(newScore);
      
      setRecycledSuccess(true);
      setMessage(`✅ ¡Excelente! +${product.puntos} puntos ecológicos`);
      
      setTimeout(() => {
        setProduct(null);
        setBarcode('');
        setRecycledSuccess(false);
      }, 2000);
    }
  };

  const recommendation = product ? getBasketRecommendation(product) : null;

  return (
    <div className="barcode-scanner">
      <div className="scanner-container">
        <div className="scanner-header">
          <h2>🔍 Escanear Producto</h2>
          <p>Escanea el código de barras para saber dónde reciclarlo</p>
        </div>

        <form onSubmit={handleSearch} className="barcode-form">
          <div className="input-group">
            <input
              type="text"
              value={barcode}
              onChange={handleBarcodeChange}
              placeholder="Ingresa o escanea código de barras (ej: 5001431001000)"
              className="barcode-input"
              autoFocus
            />
            <button type="submit" className="btn-scan">
              🔎 Buscar
            </button>
          </div>
        </form>

        {message && (
          <div className={`message ${recycledSuccess ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        {product && !recycledSuccess && (
          <div className="product-result">
            <div className="product-info">
              <h3>{product.nombre}</h3>
              <p className="barcode-code">📦 Código: {product.barcode}</p>
              <p className="category">Categoría: {product.categoria}</p>
            </div>

            <div className="basket-recommendation">
              <div
                className="basket-display"
                style={{ backgroundColor: recommendation.color }}
              >
                <h4>{recommendation.nombre}</h4>
              </div>
              <p className="basket-description">
                {recommendation.descripcion}
              </p>
              <div className="basket-examples">
                <strong>Ejemplos:</strong>
                <ul>
                  {recommendation.ejemplos.map((ejemplo, idx) => (
                    <li key={idx}>{ejemplo}</li>
                  ))}
                </ul>
              </div>
              <p className="impact">{recommendation.impacto}</p>
            </div>

            <button onClick={handleRecycled} className="btn btn-recycled">
              ✅ Confirmé que lo reciclé
            </button>
          </div>
        )}

        <div className="sample-barcodes">
          <h4>Códigos de ejemplo para probar:</h4>
          <div className="barcode-examples">
            {PRODUCTS_DATABASE.slice(0, 6).map((product) => (
              <button
                key={product.barcode}
                onClick={() => {
                  setBarcode(product.barcode);
                  const foundProduct = PRODUCTS_DATABASE.find(
                    p => p.barcode === product.barcode
                  );
                  setProduct(foundProduct);
                  setMessage('');
                }}
                className="example-btn"
              >
                <span className="emoji">{product.categoria === 'plástico' ? '🔺' : product.categoria === 'vidrio' ? '🟢' : '🔴'}</span>
                <span className="name">{product.nombre}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarcodeScanner;
