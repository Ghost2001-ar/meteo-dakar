import React, { useState, useEffect } from 'react';
import { getMeteoDakar } from '../services/api';
import './MeteoDakar.css';

const MeteoDakar = () => {
  const [meteo, setMeteo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeteo = async () => {
      try {
        setLoading(true);
        const data = await getMeteoDakar();
        setMeteo(data);
        setError(null);
      } catch (err) {
        setError('Impossible de charger les données météo');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeteo();
    
    // Rafraîchir les données toutes les 10 minutes
    const interval = setInterval(fetchMeteo, 600000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="meteo-container loading">
        <div className="spinner"></div>
        <p>Chargement de la météo pour Dakar...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="meteo-container error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Réessayer
        </button>
      </div>
    );
  }

  if (!meteo) return null;

  const { main, weather, wind, sys, name } = meteo;
  const weatherInfo = weather[0];

  return (
    <div className="meteo-container">
      <div className="meteo-card">
        <h2>Météo à {name}, Sénégal</h2>
        
        <div className="meteo-icon">
          <img 
            src={`http://openweathermap.org/img/wn/${weatherInfo.icon}@4x.png`}
            alt={weatherInfo.description}
          />
        </div>

        <div className="meteo-temp">
          <span className="temperature">
            {Math.round(main.temp)}°C
          </span>
          <span className="ressenti">
            Ressenti {Math.round(main.feels_like)}°C
          </span>
        </div>

        <div className="meteo-description">
          {weatherInfo.description}
        </div>

        <div className="meteo-details">
          <div className="detail">
            <span className="label">Humidité</span>
            <span className="value">{main.humidity}%</span>
          </div>
          <div className="detail">
            <span className="label">Vent</span>
            <span className="value">{wind.speed} m/s</span>
          </div>
          <div className="detail">
            <span className="label">Pression</span>
            <span className="value">{main.pressure} hPa</span>
          </div>
          <div className="detail">
            <span className="label">Min/Max</span>
            <span className="value">
              {Math.round(main.temp_min)}° / {Math.round(main.temp_max)}°
            </span>
          </div>
        </div>

        <div className="soleil-info">
          <div className="lever">
            🌅 Lever: {new Date(sys.sunrise * 1000).toLocaleTimeString('fr-FR')}
          </div>
          <div className="coucher">
            🌇 Coucher: {new Date(sys.sunset * 1000).toLocaleTimeString('fr-FR')}
          </div>
        </div>

        <div className="derniere-maj">
          Dernière mise à jour: {new Date().toLocaleTimeString('fr-FR')}
        </div>
      </div>
    </div>
  );
};

export default MeteoDakar;