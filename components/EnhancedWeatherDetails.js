import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const EnhancedWeatherDetails = ({ weather, style }) => {
  const getUVIndexColor = (uvIndex) => {
    if (uvIndex <= 2) return '#4CAF50';
    if (uvIndex <= 5) return '#8BC34A';
    if (uvIndex <= 7) return '#FF9800';
    if (uvIndex <= 10) return '#FF5722';
    return '#F44336';
  };

  const getUVIndexLabel = (uvIndex) => {
    if (uvIndex <= 2) return 'Low';
    if (uvIndex <= 5) return 'Moderate';
    if (uvIndex <= 7) return 'High';
    if (uvIndex <= 10) return 'Very High';
    return 'Extreme';
  };

  const getAirQualityColor = (aqi) => {
    if (aqi <= 50) return '#4CAF50';
    if (aqi <= 100) return '#8BC34A';
    if (aqi <= 150) return '#FF9800';
    if (aqi <= 200) return '#FF5722';
    return '#F44336';
  };

  const getAirQualityLabel = (aqi) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive';
    if (aqi <= 200) return 'Unhealthy';
    return 'Very Unhealthy';
  };

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  const weatherDetails = [
    {
      title: 'Humidity',
      value: `${weather?.humidity || 0}%`,
      icon: 'water',
      color: '#4FC3F7',
      description: weather?.humidity > 70 ? 'High humidity' : weather?.humidity < 30 ? 'Low humidity' : 'Comfortable'
    },
    {
      title: 'Wind Speed',
      value: `${weather?.windSpeed || 0} km/h`,
      icon: 'leaf',
      color: '#81C784',
      description: weather?.windDirection ? `${getWindDirection(weather.windDirection)}` : 'Wind direction'
    },
    {
      title: 'Pressure',
      value: `${weather?.pressure || 0} hPa`,
      icon: 'speedometer',
      color: '#FFB74D',
      description: weather?.pressure > 1013 ? 'High pressure' : 'Low pressure'
    },
    {
      title: 'Visibility',
      value: `${weather?.visibility || 0} km`,
      icon: 'eye',
      color: '#BA68C8',
      description: weather?.visibility > 10 ? 'Excellent' : weather?.visibility > 5 ? 'Good' : 'Poor'
    },
    {
      title: 'UV Index',
      value: weather?.uvIndex || 0,
      icon: 'sunny',
      color: getUVIndexColor(weather?.uvIndex || 0),
      description: getUVIndexLabel(weather?.uvIndex || 0)
    },
    {
      title: 'Air Quality',
      value: weather?.airQuality || 'N/A',
      icon: 'leaf',
      color: getAirQualityColor(weather?.airQuality || 0),
      description: getAirQualityLabel(weather?.airQuality || 0)
    },
    {
      title: 'Dew Point',
      value: `${weather?.dewPoint || 0}°`,
      icon: 'water',
      color: '#64B5F6',
      description: weather?.dewPoint > 20 ? 'High' : 'Low'
    },
    {
      title: 'Cloud Cover',
      value: `${weather?.cloudCover || 0}%`,
      icon: 'cloudy',
      color: '#90A4AE',
      description: weather?.cloudCover > 75 ? 'Overcast' : weather?.cloudCover > 25 ? 'Partly cloudy' : 'Clear'
    }
  ];

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>Detailed Weather</Text>
      <View style={styles.grid}>
        {weatherDetails.map((detail, index) => (
          <Animatable.View
            key={index}
            animation="fadeInUp"
            delay={index * 100}
            style={styles.detailCard}
          >
            <View style={styles.detailHeader}>
              <Ionicons name={detail.icon} size={20} color={detail.color} />
              <Text style={styles.detailTitle}>{detail.title}</Text>
            </View>
            <Text style={[styles.detailValue, { color: detail.color }]}>
              {detail.value}
            </Text>
            <Text style={styles.detailDescription}>
              {detail.description}
            </Text>
          </Animatable.View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  detailCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 15,
    margin: 4,
    minWidth: '45%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginLeft: 8,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  detailDescription: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    fontStyle: 'italic',
  },
});

export default EnhancedWeatherDetails;
