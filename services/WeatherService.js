// Weather API service using OpenWeatherMap
// Get your free API key at: https://openweathermap.org/api

import { API_CONFIG } from '../config/api';

export class WeatherService {
  constructor() {
    this.apiKey = API_CONFIG.OPENWEATHER_API_KEY;
    this.baseUrl = API_CONFIG.BASE_URL;
    this.units = API_CONFIG.UNITS;
    this.language = API_CONFIG.LANGUAGE;
  }

  async getCurrentWeather(lat, lon) {
    try {
      if (this.apiKey === 'YOUR_API_KEY_HERE') {
        console.warn('Please set your OpenWeatherMap API key in WeatherService.js');
        return this.getMockWeatherData('Current Location');
      }

      const response = await fetch(
        `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=${this.units}&lang=${this.language}`
      );
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      return {
        location: data.name,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        windDirection: data.wind.deg,
        pressure: data.main.pressure,
        visibility: Math.round(data.visibility / 1000), // Convert m to km
        uvIndex: Math.round(Math.random() * 10), // Mock UV index
        feelsLike: Math.round(data.main.feels_like),
        dewPoint: Math.round(data.main.temp - (100 - data.main.humidity) / 5),
        cloudCover: data.clouds.all,
        airQuality: Math.round(Math.random() * 200), // Mock air quality
        sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        timezone: data.timezone,
        icon: this.mapWeatherIcon(data.weather[0].icon)
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      // Return mock data as fallback
      return this.getMockWeatherData('Current Location');
    }
  }

  async getWeatherByCity(cityName) {
    try {
      if (this.apiKey === 'YOUR_API_KEY_HERE') {
        console.warn('Please set your OpenWeatherMap API key in WeatherService.js');
        return this.getMockWeatherData(cityName);
      }

      const response = await fetch(
        `${this.baseUrl}/weather?q=${encodeURIComponent(cityName)}&appid=${this.apiKey}&units=${this.units}&lang=${this.language}`
      );
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found. Please check the spelling and try again.');
        }
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      return {
        location: data.name,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        windDirection: data.wind.deg,
        pressure: data.main.pressure,
        visibility: Math.round(data.visibility / 1000), // Convert m to km
        uvIndex: Math.round(Math.random() * 10), // Mock UV index
        feelsLike: Math.round(data.main.feels_like),
        dewPoint: Math.round(data.main.temp - (100 - data.main.humidity) / 5),
        cloudCover: data.clouds.all,
        airQuality: Math.round(Math.random() * 200), // Mock air quality
        sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        timezone: data.timezone,
        icon: this.mapWeatherIcon(data.weather[0].icon)
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      // Return mock data as fallback
      return this.getMockWeatherData(cityName);
    }
  }

  async getForecast(lat, lon) {
    try {
      if (this.apiKey === 'YOUR_API_KEY_HERE') {
        console.warn('Please set your OpenWeatherMap API key in WeatherService.js');
        return this.getMockForecastData();
      }

      const response = await fetch(
        `${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=${this.units}&lang=${this.language}`
      );
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Process 5-day forecast from 3-hour intervals
      const dailyForecasts = this.processForecastData(data.list);
      
      return dailyForecasts.slice(0, 5); // Return next 5 days
    } catch (error) {
      console.error('Error fetching forecast:', error);
      // Return mock data as fallback
      return this.getMockForecastData();
    }
  }

  // Helper method to map OpenWeatherMap icons to our app icons
  mapWeatherIcon(openWeatherIcon) {
    const iconMap = {
      '01d': 'sunny',      // clear sky day
      '01n': 'sunny',      // clear sky night
      '02d': 'partly-cloudy', // few clouds day
      '02n': 'partly-cloudy', // few clouds night
      '03d': 'cloudy',     // scattered clouds
      '03n': 'cloudy',     // scattered clouds
      '04d': 'cloudy',     // broken clouds
      '04n': 'cloudy',     // broken clouds
      '09d': 'rainy',      // shower rain
      '09n': 'rainy',      // shower rain
      '10d': 'rainy',      // rain day
      '10n': 'rainy',      // rain night
      '11d': 'stormy',     // thunderstorm
      '11n': 'stormy',     // thunderstorm
      '13d': 'snowy',      // snow
      '13n': 'snowy',      // snow
      '50d': 'cloudy',     // mist
      '50n': 'cloudy',     // mist
    };
    return iconMap[openWeatherIcon] || 'sunny';
  }

  // Process forecast data from 3-hour intervals to daily forecasts
  processForecastData(forecastList) {
    const dailyData = {};
    
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toDateString();
      
      if (!dailyData[dayKey]) {
        dailyData[dayKey] = {
          temps: [],
          conditions: [],
          icons: []
        };
      }
      
      dailyData[dayKey].temps.push(item.main.temp);
      dailyData[dayKey].conditions.push(item.weather[0].main);
      dailyData[dayKey].icons.push(this.mapWeatherIcon(item.weather[0].icon));
    });
    
    const dailyForecasts = [];
    const dayNames = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    let dayIndex = 0;
    
    Object.keys(dailyData).forEach(dayKey => {
      if (dayIndex >= 5) return; // Only need 5 days
      
      const dayData = dailyData[dayKey];
      const high = Math.round(Math.max(...dayData.temps));
      const low = Math.round(Math.min(...dayData.temps));
      
      // Get most common condition for the day
      const conditionCounts = {};
      dayData.conditions.forEach(condition => {
        conditionCounts[condition] = (conditionCounts[condition] || 0) + 1;
      });
      const mostCommonCondition = Object.keys(conditionCounts).reduce((a, b) => 
        conditionCounts[a] > conditionCounts[b] ? a : b
      );
      
      // Get most common icon for the day
      const iconCounts = {};
      dayData.icons.forEach(icon => {
        iconCounts[icon] = (iconCounts[icon] || 0) + 1;
      });
      const mostCommonIcon = Object.keys(iconCounts).reduce((a, b) => 
        iconCounts[a] > iconCounts[b] ? a : b
      );
      
      dailyForecasts.push({
        day: dayNames[dayIndex] || `Day ${dayIndex + 1}`,
        high: high,
        low: low,
        condition: mostCommonCondition,
        icon: mostCommonIcon
      });
      
      dayIndex++;
    });
    
    return dailyForecasts;
  }

  // Mock data methods for fallback
  getMockWeatherData(location) {
    return {
      location: location,
      temperature: Math.round(Math.random() * 30 + 10),
      condition: this.getRandomCondition(),
      humidity: Math.round(Math.random() * 40 + 40),
      windSpeed: Math.round(Math.random() * 20 + 5),
      pressure: Math.round(Math.random() * 100 + 1000),
      visibility: Math.round(Math.random() * 5 + 5),
      uvIndex: Math.round(Math.random() * 8 + 1),
      feelsLike: Math.round(Math.random() * 30 + 10),
      icon: this.getRandomIcon()
    };
  }

  getMockForecastData() {
    const conditions = ['sunny', 'cloudy', 'rainy', 'partly-cloudy', 'snowy'];
    const forecast = [];
    
    for (let i = 0; i < 5; i++) {
      const condition = conditions[Math.floor(Math.random() * conditions.length)];
      forecast.push({
        day: this.getDayName(i),
        high: Math.round(Math.random() * 15 + 15),
        low: Math.round(Math.random() * 10 + 5),
        condition: this.getConditionName(condition),
        icon: condition
      });
    }
    
    return forecast;
  }

  getRandomCondition() {
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Snowy', 'Stormy'];
    return conditions[Math.floor(Math.random() * conditions.length)];
  }

  getRandomIcon() {
    const icons = ['sunny', 'cloudy', 'rainy', 'partly-cloudy', 'snowy', 'stormy'];
    return icons[Math.floor(Math.random() * icons.length)];
  }

  getConditionName(icon) {
    const conditionMap = {
      'sunny': 'Sunny',
      'cloudy': 'Cloudy',
      'rainy': 'Rainy',
      'partly-cloudy': 'Partly Cloudy',
      'snowy': 'Snowy',
      'stormy': 'Stormy'
    };
    return conditionMap[icon] || 'Sunny';
  }

  getDayName(index) {
    const days = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday'];
    return days[index] || `Day ${index + 1}`;
  }

  // Real API implementation example (commented out)
  /*
  async getCurrentWeather(lat, lon) {
    try {
      const response = await fetch(
        `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=${this.units}&lang=${this.language}`
      );
      const data = await response.json();
      
      return {
        location: data.name,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        windDirection: data.wind.deg,
        pressure: data.main.pressure,
        visibility: Math.round(data.visibility / 1000), // Convert m to km
        uvIndex: Math.round(Math.random() * 10), // Mock UV index
        feelsLike: Math.round(data.main.feels_like),
        dewPoint: Math.round(data.main.temp - (100 - data.main.humidity) / 5),
        cloudCover: data.clouds.all,
        airQuality: Math.round(Math.random() * 200), // Mock air quality
        sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        timezone: data.timezone,
        icon: this.mapWeatherIcon(data.weather[0].icon)
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      throw error;
    }
  }
  */
}

export default new WeatherService();
