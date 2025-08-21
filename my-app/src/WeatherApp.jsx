import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Sun,
  Cloud,
  CloudRain,
  Snowflake,
  Wind,
  Eye,
  Droplets,
  Thermometer,
} from "lucide-react";
import WeatherCard from "./components/WeatherCard.jsx";
import ForecastCard from "./components/ForecastCard.jsx";
import WeatherDetails from "./components/WeatherDetails.jsx";
import "./WeatherApp.css";

const WeatherApp = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState("light");

  const API_KEY = "94b95f8a5ff0f75a38bfe421dd29f68c";
  const BASE_URL = "https://api.openweathermap.org/data/2.5";

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
          setError("Unable to get your location. Please search for a city.");
        }
      );
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError("");

    try {
      const [currentResponse, forecastResponse] = await Promise.all([
        fetch(
          `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        ),
        fetch(
          `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        ),
      ]);

      if (!currentResponse.ok || !forecastResponse.ok) {
        throw new Error("Weather data not found");
      }

      const currentData = await currentResponse.json();
      const forecastData = await forecastResponse.json();

      setWeatherData(currentData);
      setForecast(forecastData);
      setLocation(currentData.name);
    } catch (err) {
      setError("Failed to fetch weather data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setError("");

    try {
      const [currentResponse, forecastResponse] = await Promise.all([
        fetch(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`),
        fetch(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`),
      ]);

      if (!currentResponse.ok || !forecastResponse.ok) {
        throw new Error("City not found");
      }

      const currentData = await currentResponse.json();
      const forecastData = await forecastResponse.json();

      setWeatherData(currentData);
      setForecast(forecastData);
    } catch (err) {
      setError("City not found. Please check the spelling and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (location.trim()) {
      fetchWeatherByCity(location.trim());
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const getWeatherIcon = (weatherCode) => {
    const iconMap = {
      "01d": Sun,
      "01n": Sun,
      "02d": Cloud,
      "02n": Cloud,
      "03d": Cloud,
      "03n": Cloud,
      "04d": Cloud,
      "04n": Cloud,
      "09d": CloudRain,
      "09n": CloudRain,
      "10d": CloudRain,
      "10n": CloudRain,
      "11d": CloudRain,
      "11n": CloudRain,
      "13d": Snowflake,
      "13n": Snowflake,
      "50d": Wind,
      "50n": Wind,
    };
    return iconMap[weatherCode] || Cloud;
  };

  return (
    <div className={`weather-app ${theme}`}>
      <div className="container">
        <header className="header">
          <h1>🌤️ Weather Forecast</h1>
        </header>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search for a city..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              Search
            </button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {weatherData && !loading && (
          <div className="weather-content">
            <WeatherCard
              weatherData={weatherData}
              getWeatherIcon={getWeatherIcon}
            />

            <WeatherDetails weatherData={weatherData} />

            {forecast && (
              <div className="forecast-section">
                <h3>5-Day Forecast</h3>
                <div className="forecast-grid">
                  {forecast.list
                    .filter((_, index) => index % 8 === 0)
                    .slice(0, 5)
                    .map((item, index) => (
                      <ForecastCard
                        key={index}
                        forecastData={item}
                        getWeatherIcon={getWeatherIcon}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
