import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import BeautifulWeatherIcon from './BeautifulWeatherIcon';

const HourlyForecast = ({ hourlyData, style }) => {
  const formatHour = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getHourlyData = () => {
    // Mock hourly data for demonstration
    const now = new Date();
    const hourly = [];
    
    for (let i = 0; i < 24; i++) {
      const hour = new Date(now.getTime() + i * 60 * 60 * 1000);
      hourly.push({
        time: hour.getHours(),
        timestamp: hour.getTime() / 1000,
        temperature: Math.round(Math.random() * 10 + 15),
        condition: ['sunny', 'cloudy', 'rainy', 'partly-cloudy'][Math.floor(Math.random() * 4)],
        precipitation: Math.random() * 30,
        windSpeed: Math.round(Math.random() * 20 + 5),
      });
    }
    
    return hourly;
  };

  const hourly = hourlyData || getHourlyData();

  return (
    <Animatable.View animation="fadeInUp" delay={800} style={[styles.container, style]}>
      <Text style={styles.title}>24-Hour Forecast</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {hourly.map((hour, index) => (
          <Animatable.View
            key={index}
            animation="fadeInRight"
            delay={index * 50}
            style={styles.hourCard}
          >
            <Text style={styles.hourText}>
              {formatHour(hour.timestamp)}
            </Text>
            <BeautifulWeatherIcon
              condition={hour.condition}
              size={30}
              animated={false}
            />
            <Text style={styles.tempText}>
              {hour.temperature}°
            </Text>
            <View style={styles.details}>
              <View style={styles.detailRow}>
                <Ionicons name="water" size={12} color="#4FC3F7" />
                <Text style={styles.detailText}>
                  {Math.round(hour.precipitation)}%
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="leaf" size={12} color="#81C784" />
                <Text style={styles.detailText}>
                  {hour.windSpeed}km/h
                </Text>
              </View>
            </View>
          </Animatable.View>
        ))}
      </ScrollView>
    </Animatable.View>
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
  scrollContent: {
    paddingHorizontal: 5,
  },
  hourCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    minWidth: 80,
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
  hourText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
  },
  tempText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 8,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  details: {
    marginTop: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  detailText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    marginLeft: 4,
  },
});

export default HourlyForecast;
