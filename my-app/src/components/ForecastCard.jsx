import React from 'react';

const ForecastCard = ({ forecastData, getWeatherIcon }) => {
  const IconComponent = getWeatherIcon(forecastData.weather[0].icon);
  
  const formatDay = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    }
  };

  return (
    <div className="forecast-card">
      <div className="forecast-day">
        {formatDay(forecastData.dt)}
      </div>
      
      <div className="forecast-icon">
        <IconComponent size={40} />
      </div>
      
      <div className="forecast-temps">
        <span className="high-temp">
          {Math.round(forecastData.main.temp_max)}°
        </span>
        <span className="low-temp">
          {Math.round(forecastData.main.temp_min)}°
        </span>
      </div>
      
      <div className="forecast-condition">
        {forecastData.weather[0].main}
      </div>
    </div>
  );
};

export default ForecastCard;
