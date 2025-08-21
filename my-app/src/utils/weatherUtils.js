// utils/weatherUtils.js - Weather utility functions

/**
 * Convert temperature from Celsius to Fahrenheit
 */
export const celsiusToFahrenheit = (celsius) => {
  return (celsius * 9) / 5 + 32;
};

/**
 * Convert temperature from Fahrenheit to Celsius
 */
export const fahrenheitToCelsius = (fahrenheit) => {
  return ((fahrenheit - 32) * 5) / 9;
};

/**
 * Convert wind speed from m/s to mph
 */
export const msToMph = (ms) => {
  return ms * 2.237;
};

/**
 * Convert wind speed from m/s to km/h
 */
export const msToKmh = (ms) => {
  return ms * 3.6;
};

/**
 * Get wind direction from degrees
 */
export const getWindDirection = (degrees) => {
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

/**
 * Get weather condition emoji based on weather code
 */
export const getWeatherEmoji = (weatherCode, isDay = true) => {
  const emojiMap = {
    // Clear
    "01d": "☀️",
    "01n": "🌙",
    // Few clouds
    "02d": "⛅",
    "02n": "☁️",
    // Scattered clouds
    "03d": "☁️",
    "03n": "☁️",
    // Broken clouds
    "04d": "☁️",
    "04n": "☁️",
    // Shower rain
    "09d": "🌦️",
    "09n": "🌧️",
    // Rain
    "10d": "🌧️",
    "10n": "🌧️",
    // Thunderstorm
    "11d": "⛈️",
    "11n": "⛈️",
    // Snow
    "13d": "❄️",
    "13n": "❄️",
    // Mist
    "50d": "🌫️",
    "50n": "🌫️",
  };
  return emojiMap[weatherCode] || "🌤️";
};

/**
 * Format timestamp to readable time
 */
export const formatTime = (timestamp, options = {}) => {
  const defaultOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };
  return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
    ...defaultOptions,
    ...options,
  });
};

/**
 * Format timestamp to readable date
 */
export const formatDate = (timestamp, options = {}) => {
  const defaultOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    ...defaultOptions,
    ...options,
  });
};

/**
 * Get relative day name (Today, Tomorrow, etc.)
 */
export const getRelativeDay = (timestamp) => {
  const date = new Date(timestamp * 1000);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return "Tomorrow";
  } else {
    return date.toLocaleDateString("en-US", { weekday: "long" });
  }
};

/**
 * Get air quality description from AQI value
 */
export const getAirQualityDescription = (aqi) => {
  if (aqi <= 50) return { level: "Good", color: "#00e400" };
  if (aqi <= 100) return { level: "Moderate", color: "#ffff00" };
  if (aqi <= 150)
    return { level: "Unhealthy for Sensitive Groups", color: "#ff7e00" };
  if (aqi <= 200) return { level: "Unhealthy", color: "#ff0000" };
  if (aqi <= 300) return { level: "Very Unhealthy", color: "#8f3f97" };
  return { level: "Hazardous", color: "#7e0023" };
};

/**
 * Get UV index description
 */
export const getUVIndexDescription = (uvIndex) => {
  if (uvIndex <= 2) return { level: "Low", color: "#00e400" };
  if (uvIndex <= 5) return { level: "Moderate", color: "#ffff00" };
  if (uvIndex <= 7) return { level: "High", color: "#ff7e00" };
  if (uvIndex <= 10) return { level: "Very High", color: "#ff0000" };
  return { level: "Extreme", color: "#8f3f97" };
};

/**
 * Calculate feels like temperature based on temperature, humidity, and wind
 */
export const calculateFeelsLike = (temp, humidity, windSpeed) => {
  // Simplified heat index calculation
  if (temp >= 27) {
    // Above 80°F
    const T = temp;
    const H = humidity;
    let HI = -8.78469475556 + 1.61139411 * T + 2.33854883889 * H;
    HI += -0.14611605 * T * H + -0.012308094 * T * T;
    HI += -0.0164248277778 * H * H + 0.002211732 * T * T * H;
    HI += 0.00072546 * T * H * H + -0.000003582 * T * T * H * H;
    return Math.round(HI);
  }

  // Wind chill calculation for cold temperatures
  if (temp <= 10 && windSpeed > 1.3) {
    const windKmh = windSpeed * 3.6;
    const windChill =
      13.12 +
      0.6215 * temp -
      11.37 * Math.pow(windKmh, 0.16) +
      0.3965 * temp * Math.pow(windKmh, 0.16);
    return Math.round(windChill);
  }

  return Math.round(temp);
};

/**
 * Get weather severity level for alerts
 */
export const getWeatherSeverity = (weatherCode) => {
  const severeWeather = ["11d", "11n"]; // Thunderstorms
  const moderateWeather = ["09d", "09n", "10d", "10n", "13d", "13n"]; // Rain, snow

  if (severeWeather.includes(weatherCode)) return "severe";
  if (moderateWeather.includes(weatherCode)) return "moderate";
  return "normal";
};

/**
 * Format large numbers with appropriate units
 */
export const formatNumber = (num, unit = "") => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M${unit}`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K${unit}`;
  }
  return `${num}${unit}`;
};

/**
 * Get comfort level based on temperature and humidity
 */
export const getComfortLevel = (temp, humidity) => {
  if (temp >= 20 && temp <= 26 && humidity >= 40 && humidity <= 60) {
    return { level: "Comfortable", color: "#00e400" };
  }
  if (temp >= 15 && temp <= 30 && humidity >= 30 && humidity <= 70) {
    return { level: "Pleasant", color: "#ffff00" };
  }
  if (temp < 10 || temp > 35 || humidity > 80) {
    return { level: "Uncomfortable", color: "#ff0000" };
  }
  return { level: "Moderate", color: "#ff7e00" };
};

/**
 * Debounce function for search input
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
