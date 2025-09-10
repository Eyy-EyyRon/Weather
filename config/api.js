// API Configuration
// Get your free API key from: https://openweathermap.org/api

export const API_CONFIG = {
  // Replace with your actual OpenWeatherMap API key
  OPENWEATHER_API_KEY: '1500ca1ba481ee01f2805df0a7cf15ec',
  
  // API endpoints
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
  
  // Default units (metric for Celsius, imperial for Fahrenheit)
  UNITS: 'metric',
  
  // Language for weather descriptions
  LANGUAGE: 'en',
};

// Instructions for getting API key:
// 1. Go to https://openweathermap.org/api
// 2. Sign up for a free account
// 3. Go to "API keys" section
// 4. Copy your API key
// 5. Replace 'YOUR_API_KEY_HERE' above with your actual key
// 6. Save this file

export default API_CONFIG;
