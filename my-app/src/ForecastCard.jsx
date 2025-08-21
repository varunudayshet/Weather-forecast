import React from "react";

const ForecastCard = ({ forecastData, getWeatherIcon }) => {
  const IconComponent = getWeatherIcon(forecastData.weather[0].icon);

  const formatDay = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", { weekday: "short" });
    }
  };

  const getPrecipitationChance = () => {
    // OpenWeather API doesn't always provide pop (probability of precipitation)
    // This is a fallback calculation based on weather conditions
    const weatherId = forecastData.weather[0].id;
    if (weatherId >= 200 && weatherId < 600) {
      return Math.round((forecastData.pop || 0.7) * 100);
    }
    return Math.round((forecastData.pop || 0) * 100);
  };

  return (
    <div className="forecast-card">
      <div className="forecast-day">{formatDay(forecastData.dt)}</div>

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

      <div className="forecast-condition">{forecastData.weather[0].main}</div>

      {getPrecipitationChance() > 0 && (
        <div className="precipitation">💧 {getPrecipitationChance()}%</div>
      )}

      <div className="forecast-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{forecastData.main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">
            {Math.round(forecastData.wind.speed)} m/s
          </span>
        </div>
      </div>
    </div>
  );
};

export default ForecastCard;
