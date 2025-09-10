import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const BeautifulWeatherIcon = ({ 
  condition, 
  size = 80, 
  animated = true, 
  showLabel = false,
  style 
}) => {
  const getWeatherIcon = (condition) => {
    const iconMap = {
      'sunny': 'sunny',
      'clear': 'sunny',
      'sun': 'sunny',
      'cloudy': 'cloudy',
      'clouds': 'cloudy',
      'overcast': 'cloudy',
      'rainy': 'rainy',
      'rain': 'rainy',
      'drizzle': 'rainy',
      'shower rain': 'rainy',
      'partly-cloudy': 'partly-sunny',
      'partly cloudy': 'partly-sunny',
      'snowy': 'snow',
      'snow': 'snow',
      'stormy': 'thunderstorm',
      'thunderstorm': 'thunderstorm',
      'wind': 'leaf',
      'windy': 'leaf',
      'mist': 'cloudy',
      'fog': 'cloudy',
      'haze': 'cloudy',
    };
    return iconMap[condition?.toLowerCase()] || 'sunny';
  };

  const getWeatherColor = (condition) => {
    const colorMap = {
      'sunny': '#FFD700',
      'clear': '#FFD700',
      'sun': '#FFD700',
      'cloudy': '#B0C4DE',
      'clouds': '#B0C4DE',
      'overcast': '#B0C4DE',
      'rainy': '#4682B4',
      'rain': '#4682B4',
      'drizzle': '#87CEEB',
      'shower rain': '#4682B4',
      'partly-cloudy': '#87CEEB',
      'partly cloudy': '#87CEEB',
      'snowy': '#F0F8FF',
      'snow': '#F0F8FF',
      'stormy': '#2F4F4F',
      'thunderstorm': '#2F4F4F',
      'wind': '#90EE90',
      'windy': '#90EE90',
      'mist': '#D3D3D3',
      'fog': '#D3D3D3',
      'haze': '#D3D3D3',
    };
    return colorMap[condition?.toLowerCase()] || '#FFD700';
  };

  const getAnimation = (condition) => {
    const animationMap = {
      'sunny': 'pulse',
      'clear': 'pulse',
      'sun': 'pulse',
      'cloudy': 'fadeIn',
      'clouds': 'fadeIn',
      'overcast': 'fadeIn',
      'rainy': 'bounce',
      'rain': 'bounce',
      'drizzle': 'bounce',
      'shower rain': 'bounce',
      'partly-cloudy': 'fadeIn',
      'partly cloudy': 'fadeIn',
      'snowy': 'bounce',
      'snow': 'bounce',
      'stormy': 'shake',
      'thunderstorm': 'shake',
      'wind': 'swing',
      'windy': 'swing',
      'mist': 'fadeIn',
      'fog': 'fadeIn',
      'haze': 'fadeIn',
    };
    return animationMap[condition?.toLowerCase()] || 'fadeIn';
  };

  const iconName = getWeatherIcon(condition);
  const iconColor = getWeatherColor(condition);
  const animation = getAnimation(condition);

  const IconComponent = () => (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Ionicons 
        name={iconName} 
        size={size} 
        color={iconColor}
        style={styles.icon}
      />
      {showLabel && (
        <Text style={[styles.label, { fontSize: size * 0.15 }]}>
          {condition}
        </Text>
      )}
    </View>
  );

  if (animated) {
    return (
      <Animatable.View
        animation={animation}
        iterationCount="infinite"
        duration={3000}
        style={styles.animatedContainer}
      >
        <IconComponent />
      </Animatable.View>
    );
  }

  return <IconComponent />;
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  animatedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  label: {
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default BeautifulWeatherIcon;
