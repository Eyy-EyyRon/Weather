import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const WeatherInsights = ({ weather, style }) => {
  const getInsights = () => {
    const insights = [];
    const temp = weather?.temperature || 0;
    const humidity = weather?.humidity || 0;
    const windSpeed = weather?.windSpeed || 0;
    const condition = weather?.condition?.toLowerCase() || '';

    // Temperature insights
    if (temp > 30) {
      insights.push({
        icon: 'thermometer',
        color: '#FF5722',
        title: 'Hot Weather',
        description: 'Stay hydrated and avoid prolonged sun exposure',
        type: 'warning'
      });
    } else if (temp < 5) {
      insights.push({
        icon: 'snow',
        color: '#2196F3',
        title: 'Cold Weather',
        description: 'Dress warmly and be cautious of icy conditions',
        type: 'info'
      });
    }

    // Humidity insights
    if (humidity > 80) {
      insights.push({
        icon: 'water',
        color: '#4FC3F7',
        title: 'High Humidity',
        description: 'Feels warmer than actual temperature',
        type: 'info'
      });
    } else if (humidity < 30) {
      insights.push({
        icon: 'leaf',
        color: '#FF9800',
        title: 'Low Humidity',
        description: 'Stay hydrated and use moisturizer',
        type: 'info'
      });
    }

    // Wind insights
    if (windSpeed > 25) {
      insights.push({
        icon: 'leaf',
        color: '#FF9800',
        title: 'Strong Winds',
        description: 'Be cautious when driving and secure loose objects',
        type: 'warning'
      });
    }

    // Weather condition insights
    if (condition.includes('rain') || condition.includes('storm')) {
      insights.push({
        icon: 'umbrella',
        color: '#2196F3',
        title: 'Rain Expected',
        description: 'Carry an umbrella and drive carefully',
        type: 'info'
      });
    }

    if (condition.includes('snow')) {
      insights.push({
        icon: 'snow',
        color: '#E1F5FE',
        title: 'Snow Conditions',
        description: 'Roads may be slippery, drive with caution',
        type: 'warning'
      });
    }

    if (condition.includes('sunny') || condition.includes('clear')) {
      insights.push({
        icon: 'sunny',
        color: '#FFD700',
        title: 'Perfect Weather',
        description: 'Great day for outdoor activities!',
        type: 'success'
      });
    }

    // UV Index insights
    const uvIndex = weather?.uvIndex || 0;
    if (uvIndex > 7) {
      insights.push({
        icon: 'sunny',
        color: '#FF5722',
        title: 'High UV Index',
        description: 'Use sunscreen and avoid peak sun hours',
        type: 'warning'
      });
    }

    return insights.slice(0, 3); // Limit to 3 insights
  };

  const insights = getInsights();

  if (insights.length === 0) return null;

  return (
    <Animatable.View animation="fadeInUp" delay={1000} style={[styles.container, style]}>
      <Text style={styles.title}>Weather Insights</Text>
      {insights.map((insight, index) => (
        <Animatable.View
          key={index}
          animation="fadeInLeft"
          delay={index * 200}
          style={[styles.insightCard, styles[`${insight.type}Card`]]}
        >
          <View style={styles.insightHeader}>
            <Ionicons name={insight.icon} size={20} color={insight.color} />
            <Text style={[styles.insightTitle, { color: insight.color }]}>
              {insight.title}
            </Text>
          </View>
          <Text style={styles.insightDescription}>
            {insight.description}
          </Text>
        </Animatable.View>
      ))}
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
  insightCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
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
  successCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  warningCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  infoCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  insightDescription: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 30,
  },
});

export default WeatherInsights;
