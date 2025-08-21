import React from 'react';
import { MapPin } from 'lucide-react';

const WeatherCard = ({ weatherData, getWeatherIcon }) => {
  const IconComponent = getWeatherIcon(weatherData.weather[0].icon);
  
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="weather-card">
      <div className="weather-card-header">
        <div className="location">
          <MapPin size={20} />
          <span>{weatherData.name}, {weatherData.sys.country}</span>
        </div>
        <div className="date">{formatDate()}</div>
      </div>

      <div className="weather-main">
        <div className="weather-icon">
          <IconComponent size={80} />
        </div>
        
        <div className="weather-info">
          <div className="temperature">
            {Math.round(weatherData.main.temp)}°C
          </div>
          <div className="feels-like">
            Feels like {Math.round(weatherData.main.feels_like)}°C
          </div>
          <div className="description">
            {weatherData.weather[0].description.charAt(0).toUpperCase() + 
             weatherData.weather[0].description.slice(1)}
          </div>
        </div>
      </div>

      <div className="weather-extras">
        <div className="temp-range">
          <span>H: {Math.round(weatherData.main.temp_max)}°</span>
          <span>L: {Math.round(weatherData.main.temp_min)}°</span>
        </div>
        
        <div className="sun-times">
          <div className="sunrise">
            🌅 {formatTime(weatherData.sys.sunrise)}
          </div>
          <div className="sunset">
            🌇 {formatTime(weatherData.sys.sunset)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
