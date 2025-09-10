import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const ForecastItem = ({ day, condition, icon, high, low, isLast = false }) => {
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

  return (
    <Animatable.View 
      animation="fadeInRight" 
      delay={200}
      style={[styles.container, isLast && styles.lastItem]}
    >
      <Text style={styles.day}>{day}</Text>
      <View style={styles.middle}>
        <Ionicons 
          name={getWeatherIcon(icon)} 
          size={32} 
          color="white" 
        />
        <Text style={styles.condition}>{condition}</Text>
      </View>
      <View style={styles.temps}>
        <Text style={styles.high}>{high}°</Text>
        <Text style={styles.low}>{low}°</Text>
      </View>
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  day: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    width: 80,
  },
  middle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 20,
  },
  condition: {
    fontSize: 16,
    color: 'white',
    marginLeft: 10,
  },
  temps: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  high: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
    marginRight: 10,
  },
  low: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
  },
});

export default ForecastItem;
