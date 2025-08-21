// services/weatherService.js - Weather API service

const API_KEY =
  process.env.REACT_APP_OPENWEATHER_API_KEY ||
  "94b95f8a5ff0f75a38bfe421dd29f68c";
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

class WeatherService {
  /**
   * Get current weather by coordinates
   */
  async getCurrentWeatherByCoords(lat, lon) {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching current weather by coordinates:", error);
      throw new Error("Failed to fetch current weather data");
    }
  }

  /**
   * Get current weather by city name
   */
  async getCurrentWeatherByCity(city) {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(
            "City not found. Please check the spelling and try again."
          );
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching current weather by city:", error);
      throw error;
    }
  }

  /**
   * Get 5-day forecast by coordinates
   */
  async getForecastByCoords(lat, lon) {
    try {
      const response = await fetch(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching forecast by coordinates:", error);
      throw new Error("Failed to fetch forecast data");
    }
  }

  /**
   * Get 5-day forecast by city name
   */
  async getForecastByCity(city) {
    try {
      const response = await fetch(
        `${BASE_URL}/forecast?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(
            "City not found. Please check the spelling and try again."
          );
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching forecast by city:", error);
      throw error;
    }
  }

  /**
   * Get coordinates by city name using Geocoding API
   */
  async getCoordinatesByCity(city) {
    try {
      const response = await fetch(
        `${GEO_URL}/direct?q=${encodeURIComponent(
          city
        )}&limit=5&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.length === 0) {
        throw new Error(
          "City not found. Please check the spelling and try again."
        );
      }

      return data;
    } catch (error) {
      console.error("Error fetching coordinates:", error);
      throw error;
    }
  }

  /**
   * Get city name by coordinates (Reverse Geocoding)
   */
  async getCityByCoords(lat, lon) {
    try {
      const response = await fetch(
        `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data[0] || null;
    } catch (error) {
      console.error("Error fetching city by coordinates:", error);
      throw new Error("Failed to get location information");
    }
  }

  /**
   * Get complete weather data (current + forecast) by coordinates
   */
  async getCompleteWeatherByCoords(lat, lon) {
    try {
      const [currentWeather, forecast] = await Promise.all([
        this.getCurrentWeatherByCoords(lat, lon),
        this.getForecastByCoords(lat, lon),
      ]);

      return {
        current: currentWeather,
        forecast: forecast,
      };
    } catch (error) {
      console.error(
        "Error fetching complete weather data by coordinates:",
        error
      );
      throw error;
    }
  }

  /**
   * Get complete weather data (current + forecast) by city
   */
  async getCompleteWeatherByCity(city) {
    try {
      const [currentWeather, forecast] = await Promise.all([
        this.getCurrentWeatherByCity(city),
        this.getForecastByCity(city),
      ]);

      return {
        current: currentWeather,
        forecast: forecast,
      };
    } catch (error) {
      console.error("Error fetching complete weather data by city:", error);
      throw error;
    }
  }

  /**
   * Get air pollution data (requires separate API call)
   */
  async getAirPollution(lat, lon) {
    try {
      const response = await fetch(
        `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching air pollution data:", error);
      throw new Error("Failed to fetch air pollution data");
    }
  }

  /**
   * Get UV Index data (requires One Call API - subscription)
   */
  async getUVIndex(lat, lon) {
    try {
      // Note: This requires One Call API subscription
      const response = await fetch(
        `${BASE_URL}/uvi?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching UV index:", error);
      return null; // Return null if UV data is not available
    }
  }

  /**
   * Search cities with autocomplete
   */
  async searchCities(query, limit = 5) {
    if (!query || query.length < 2) {
      return [];
    }

    try {
      const response = await fetch(
        `${GEO_URL}/direct?q=${encodeURIComponent(
          query
        )}&limit=${limit}&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Format the data for easier use in components
      return data.map((city) => ({
        name: city.name,
        country: city.country,
        state: city.state || "",
        lat: city.lat,
        lon: city.lon,
        displayName: `${city.name}${city.state ? `, ${city.state}` : ""}, ${
          city.country
        }`,
      }));
    } catch (error) {
      console.error("Error searching cities:", error);
      return [];
    }
  }

  /**
   * Get user's current position
   */
  getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by this browser"));
        return;
      }

      const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      };

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          let errorMessage = "Unable to get your location";

          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location access denied by user";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information unavailable";
              break;
            case error.TIMEOUT:
              errorMessage = "Location request timed out";
              break;
          }

          reject(new Error(errorMessage));
        },
        options
      );
    });
  }

  /**
   * Check if API key is configured
   */
  isApiKeyConfigured() {
    return API_KEY && API_KEY !== "94b95f8a5ff0f75a38bfe421dd29f68c";
  }
}

// Create and export a singleton instance
const weatherService = new WeatherService();
export default weatherService;
