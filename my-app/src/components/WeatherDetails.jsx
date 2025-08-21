import React from 'react';
import { Wind, Eye, Droplets, Thermometer } from 'lucide-react';

const WeatherDetails = ({ weatherData }) => {
  return (
    <div className="weather-details">
      <h3>Weather Details</h3>
      <div className="details-grid">
        <div className="detail-card">
          <Wind size={24} />
          <span>Wind: {Math.round(weatherData.wind.speed)} m/s</span>
        </div>
        <div className="detail-card">
          <Droplets size={24} />
          <span>Humidity: {weatherData.main.humidity}%</span>
        </div>
        <div className="detail-card">
          <Thermometer size={24} />
          <span>Pressure: {weatherData.main.pressure} hPa</span>
        </div>
        <div className="detail-card">
          <Eye size={24} />
          <span>Visibility: {weatherData.visibility ? (weatherData.visibility / 1000).toFixed(1) : 'N/A'} km</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDetails;
