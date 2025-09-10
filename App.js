import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import WeatherAlert from './components/WeatherAlert';
import FavoriteButton from './components/FavoriteButton';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastItem from './components/ForecastItem';
import SettingsModal from './components/SettingsModal';
import ApiKeySetup from './components/ApiKeySetup';
import LocationDisplay from './components/LocationDisplay';
import WeatherAnimations from './components/WeatherAnimations';
import BeautifulCard from './components/BeautifulCard';
import BeautifulButton from './components/BeautifulButton';
import BeautifulInput from './components/BeautifulInput';
import BeautifulWeatherIcon from './components/BeautifulWeatherIcon';
import TimeDisplay from './components/TimeDisplay';
import EnhancedWeatherDetails from './components/EnhancedWeatherDetails';
import HourlyForecast from './components/HourlyForecast';
import WeatherInsights from './components/WeatherInsights';
import WeatherService from './services/WeatherService';
import { API_CONFIG } from './config/api';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [weatherAlert, setWeatherAlert] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showApiKeySetup, setShowApiKeySetup] = useState(false);
  const [locationPermission, setLocationPermission] = useState(null);
  const [locationAccuracy, setLocationAccuracy] = useState(null);

  // Mock weather data for demonstration
  const mockWeatherData = {
    location: 'New York',
    temperature: 22,
    condition: 'Sunny',
    humidity: 65,
    windSpeed: 12,
    pressure: 1013,
    visibility: 10,
    uvIndex: 6,
    feelsLike: 25,
    icon: 'sunny'
  };

  const mockForecast = [
    { day: 'Today', high: 25, low: 18, condition: 'Sunny', icon: 'sunny' },
    { day: 'Tomorrow', high: 23, low: 16, condition: 'Partly Cloudy', icon: 'partly-cloudy' },
    { day: 'Wednesday', high: 20, low: 14, condition: 'Rainy', icon: 'rainy' },
    { day: 'Thursday', high: 24, low: 17, condition: 'Cloudy', icon: 'cloudy' },
    { day: 'Friday', high: 26, low: 19, condition: 'Sunny', icon: 'sunny' },
  ];

  useEffect(() => {
    getCurrentLocation();
    loadFavorites();
    
    // Check if API key is set, show setup modal if not
    if (API_CONFIG.OPENWEATHER_API_KEY === 'YOUR_API_KEY_HERE') {
      setTimeout(() => {
        setShowApiKeySetup(true);
      }, 2000);
    }
    
    // Simulate weather alert
    setTimeout(() => {
      setWeatherAlert({
        type: 'storm',
        severity: 'moderate',
        title: 'Weather Alert',
        description: 'Thunderstorms expected in the next 2 hours. Stay indoors if possible.',
        time: '2 hours ago'
      });
    }, 3000);
  }, []);

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === 'granted');
      
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required to get weather data');
        // Use mock data as fallback
        setWeather(mockWeatherData);
        setForecast(mockForecast);
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setCurrentLocation(location);
      setLocationAccuracy(location.coords.accuracy);
      
      // Get real weather data
      const weatherData = await WeatherService.getCurrentWeather(
        location.coords.latitude, 
        location.coords.longitude
      );
      const forecastData = await WeatherService.getForecast(
        location.coords.latitude, 
        location.coords.longitude
      );
      
      setWeather(weatherData);
      setForecast(forecastData);
      setLoading(false);
    } catch (error) {
      console.error('Error getting location:', error);
      setLocationPermission(false);
      // Use mock data as fallback
      setWeather(mockWeatherData);
      setForecast(mockForecast);
      setLoading(false);
    }
  };

  const refreshLocation = async () => {
    setLoading(true);
    await getCurrentLocation();
  };

  const loadFavorites = async () => {
    // In a real app, load from AsyncStorage
    setFavorites([]);
  };

  const toggleFavorite = () => {
    if (weather) {
      setIsFavorite(!isFavorite);
      // In a real app, save to AsyncStorage
    }
  };

  const searchWeather = async () => {
    if (searchQuery.trim()) {
      setLoading(true);
      try {
        const weatherData = await WeatherService.getWeatherByCity(searchQuery);
        setWeather(weatherData);
        setSearchQuery('');
      } catch (error) {
        Alert.alert('Error', error.message || 'Failed to fetch weather data');
        console.error('Search weather error:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const dismissAlert = () => {
    setWeatherAlert(null);
  };

  const handleApiKeySet = (apiKey) => {
    // In a real app, you would save this to AsyncStorage or secure storage
    console.log('API key set:', apiKey);
    // For now, just close the modal
    setShowApiKeySetup(false);
  };

  const getWeatherIcon = (condition) => {
    const iconMap = {
      'sunny': 'sunny',
      'cloudy': 'cloudy',
      'rainy': 'rainy',
      'partly-cloudy': 'partly-sunny',
      'snowy': 'snow',
      'stormy': 'thunderstorm'
    };
    return iconMap[condition] || 'sunny';
  };

  const getGradientColors = (condition) => {
    const gradientMap = {
      'sunny': ['#FFD700', '#FFA500'],
      'cloudy': ['#87CEEB', '#B0C4DE'],
      'rainy': ['#4682B4', '#708090'],
      'partly-cloudy': ['#87CEEB', '#FFD700'],
      'snowy': ['#F0F8FF', '#B0C4DE'],
      'stormy': ['#2F4F4F', '#708090']
    };
    return gradientMap[condition] || ['#FFD700', '#FFA500'];
  };

  const getAnimationIntensity = (condition, temperature) => {
    if (condition?.toLowerCase().includes('heavy') || condition?.toLowerCase().includes('storm')) {
      return 'heavy';
    }
    if (condition?.toLowerCase().includes('light') || condition?.toLowerCase().includes('drizzle')) {
      return 'light';
    }
    if (temperature > 30) {
      return 'strong';
    }
    return 'medium';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Animatable.Text animation="pulse" iterationCount="infinite" style={styles.loadingText}>
          Loading Weather...
        </Animatable.Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={getGradientColors(weather?.icon)}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Weather Animations */}
          <WeatherAnimations 
            weatherCondition={weather?.condition} 
            intensity={getAnimationIntensity(weather?.condition, weather?.temperature)}
          />

          {/* Weather Alert */}
          {weatherAlert && (
            <WeatherAlert alert={weatherAlert} onDismiss={dismissAlert} />
          )}

          {/* Time Display */}
          <TimeDisplay
            timezone={weather?.timezone}
            sunrise={weather?.sunrise}
            sunset={weather?.sunset}
            currentTime={new Date()}
          />

          {/* Location Display */}
          <LocationDisplay
            location={weather?.location}
            coordinates={currentLocation?.coords}
            accuracy={locationAccuracy}
            onRefresh={refreshLocation}
            isLoading={loading}
            hasPermission={locationPermission}
          />

          {/* Header with Settings */}
          <View style={styles.headerContainer}>
            <View style={styles.searchContainer}>
              <BeautifulInput
                placeholder="Search city..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                icon="search"
                rightIcon="arrow-forward"
                onRightIconPress={searchWeather}
                style={styles.searchInput}
              />
            </View>
            <BeautifulButton
              icon="settings"
              onPress={() => setShowSettings(true)}
              variant="secondary"
              size="small"
              gradient={false}
              style={styles.settingsButton}
            />
          </View>

          {/* Current Weather */}
          <BeautifulCard 
            gradient={true}
            gradientColors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.15)']}
            animation="fadeInUp" 
            delay={500}
            style={styles.currentWeatherCard}
          >
            <View style={styles.locationRow}>
              <Text style={styles.locationText}>{weather?.location}</Text>
              <FavoriteButton 
                isFavorite={isFavorite} 
                onToggle={toggleFavorite}
                size={28}
              />
            </View>
            <View style={styles.temperatureContainer}>
              <View style={styles.temperatureLeft}>
                <Text style={styles.temperatureText}>{weather?.temperature}°</Text>
                <Text style={styles.conditionText}>{weather?.condition}</Text>
                <Text style={styles.feelsLikeText}>Feels like {weather?.feelsLike}°</Text>
              </View>
              <BeautifulWeatherIcon
                condition={weather?.condition}
                size={100}
                animated={true}
                style={styles.weatherIcon}
              />
            </View>
          </BeautifulCard>

          {/* Enhanced Weather Details */}
          <EnhancedWeatherDetails weather={weather} />

          {/* Hourly Forecast */}
          <HourlyForecast hourlyData={weather?.hourly} />

          {/* 5-Day Forecast */}
          <BeautifulCard 
            gradient={true}
            gradientColors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
            animation="fadeInUp" 
            delay={900}
            style={styles.forecastCard}
          >
            <Text style={styles.forecastTitle}>5-Day Forecast</Text>
            {forecast.map((day, index) => (
              <ForecastItem
                key={index}
                day={day.day}
                condition={day.condition}
                icon={day.icon}
                high={day.high}
                low={day.low}
                isLast={index === forecast.length - 1}
              />
            ))}
          </BeautifulCard>

          {/* Weather Insights */}
          <WeatherInsights weather={weather} />
        </ScrollView>
      </LinearGradient>

      {/* Settings Modal */}
      <SettingsModal 
        visible={showSettings} 
        onClose={() => setShowSettings(false)} 
      />

      {/* API Key Setup Modal */}
      <ApiKeySetup 
        visible={showApiKeySetup} 
        onClose={() => setShowApiKeySetup(false)}
        onApiKeySet={handleApiKeySet}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFD700',
  },
  loadingText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchContainer: {
    flex: 1,
    marginRight: 15,
  },
  searchInput: {
    marginVertical: 0,
  },
  settingsButton: {
    minWidth: 50,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  currentWeatherCard: {
    marginBottom: 20,
    padding: 25,
  },
  locationText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  temperatureContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  temperatureLeft: {
    flex: 1,
  },
  temperatureText: {
    fontSize: 72,
    color: 'white',
    fontWeight: '300',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    marginBottom: 8,
  },
  weatherIcon: {
    marginLeft: 20,
  },
  conditionText: {
    fontSize: 20,
    color: 'white',
    marginBottom: 5,
    fontWeight: '500',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  feelsLikeText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '400',
  },
  detailsCard: {
    marginBottom: 20,
    padding: 25,
  },
  detailsTitle: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  forecastCard: {
    marginBottom: 20,
    padding: 25,
  },
  forecastTitle: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
