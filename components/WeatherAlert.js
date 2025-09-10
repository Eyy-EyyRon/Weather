import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const WeatherAlert = ({ alert, onDismiss }) => {
  const getAlertIcon = (type) => {
    const iconMap = {
      'storm': 'thunderstorm',
      'rain': 'rainy',
      'snow': 'snow',
      'wind': 'leaf',
      'heat': 'flame',
      'cold': 'snow',
      'fog': 'cloudy'
    };
    return iconMap[type] || 'warning';
  };

  const getAlertColor = (severity) => {
    const colorMap = {
      'low': '#4CAF50',
      'moderate': '#FF9800',
      'high': '#F44336',
      'extreme': '#9C27B0'
    };
    return colorMap[severity] || '#FF9800';
  };

  if (!alert) return null;

  return (
    <Animatable.View 
      animation="slideInDown" 
      style={[styles.container, { borderLeftColor: getAlertColor(alert.severity) }]}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Ionicons 
            name={getAlertIcon(alert.type)} 
            size={24} 
            color={getAlertColor(alert.severity)} 
          />
          <Text style={[styles.title, { color: getAlertColor(alert.severity) }]}>
            {alert.title}
          </Text>
          <TouchableOpacity onPress={onDismiss} style={styles.dismissButton}>
            <Ionicons name="close" size={20} color="#666" />
          </TouchableOpacity>
        </View>
        <Text style={styles.description}>{alert.description}</Text>
        <Text style={styles.time}>{alert.time}</Text>
      </View>
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
    flex: 1,
  },
  dismissButton: {
    padding: 5,
  },
  description: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  time: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
});

export default WeatherAlert;
