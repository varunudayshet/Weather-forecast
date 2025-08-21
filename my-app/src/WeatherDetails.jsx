import React from "react";
import {
  Wind,
  Eye,
  Droplets,
  Thermometer,
  Gauge,
  Navigation,
} from "lucide-react";

const WeatherDetails = ({ weatherData }) => {
  const getWindDirection = (degrees) => {
    const directions = [
      "N",
      "NNE",
      "NE",
      "ENE",
      "E",
      "ESE",
      "SE",
      "SSE",
      "S",
      "SSW",
      "SW",
      "WSW",
      "W",
      "WNW",
      "NW",
      "NNW",
    ];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  const getUVIndex = () => {
    // OpenWeather free tier doesn't include UV index
    // This is a placeholder - you'd need the UV Index API
    return "N/A";
  };

  const getAirQuality = () => {
    // Placeholder for air quality - requires separate API call
    return "Good";
  };

  const detailItems = [
    {
      icon: Wind,
      label: "Wind",
      value: `${Math.round(weatherData.wind.speed)} m/s`,
      subValue: weatherData.wind.deg
        ? getWindDirection(weatherData.wind.deg)
        : "",
    },
    {
      icon: Eye,
      label: "Visibility",
      value: weatherData.visibility
        ? `${(weatherData.visibility / 1000).toFixed(1)} km`
        : "N/A",
      subValue: "",
    },
    {
      icon: Droplets,
      label: "Humidity",
      value: `${weatherData.main.humidity}%`,
      subValue:
        weatherData.main.humidity > 70
          ? "High"
          : weatherData.main.humidity < 30
          ? "Low"
          : "Normal",
    },
    {
      icon: Thermometer,
      label: "Pressure",
      value: `${weatherData.main.pressure} hPa`,
      subValue: weatherData.main.pressure > 1013 ? "High" : "Low",
    },
    {
      icon: Gauge,
      label: "UV Index",
      value: getUVIndex(),
      subValue: "",
    },
    {
      icon: Navigation,
      label: "Air Quality",
      value: getAirQuality(),
      subValue: "",
    },
  ];

  return (
    <div className="weather-details">
      <h3>Weather Details</h3>
      <div className="details-grid">
        {detailItems.map((item, index) => (
          <div key={index} className="detail-card">
            <div className="detail-header">
              <item.icon size={24} className="detail-icon" />
              <span className="detail-label">{item.label}</span>
            </div>
            <div className="detail-content">
              <div className="detail-value">{item.value}</div>
              {item.subValue && (
                <div className="detail-subvalue">{item.subValue}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Additional weather insights */}
      <div className="weather-insights">
        <div className="insight-card">
          <h4>🌡️ Temperature Insights</h4>
          <p>
            Current temperature is {Math.round(weatherData.main.temp)}°C,
            feeling like {Math.round(weatherData.main.feels_like)}°C due to
            humidity and wind conditions.
          </p>
        </div>

        <div className="insight-card">
          <h4>💨 Wind Conditions</h4>
          <p>
            {weatherData.wind.speed < 3
              ? "Light breeze"
              : weatherData.wind.speed < 7
              ? "Moderate wind"
              : "Strong wind"}
            coming from the{" "}
            {weatherData.wind.deg
              ? getWindDirection(weatherData.wind.deg)
              : "unknown direction"}
            .
          </p>
        </div>

        <div className="insight-card">
          <h4>☁️ Weather Summary</h4>
          <p>
            {weatherData.weather[0].description.charAt(0).toUpperCase() +
              weatherData.weather[0].description.slice(1)}{" "}
            conditions with
            {weatherData.main.humidity > 70
              ? " high humidity"
              : weatherData.main.humidity < 30
              ? " low humidity"
              : " moderate humidity"}
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherDetails;
