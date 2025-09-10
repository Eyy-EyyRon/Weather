import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const WeatherCard = ({ title, icon, value, unit, style }) => {
  return (
    <Animatable.View animation="fadeInUp" style={[styles.container, style]}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={24} color="white" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>
        {value}
        {unit && <Text style={styles.unit}>{unit}</Text>}
      </Text>
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    margin: 4,
    minWidth: 80,
    flex: 1,
    maxWidth: '30%',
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
  iconContainer: {
    marginBottom: 8,
  },
  title: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginBottom: 5,
    textAlign: 'center',
    fontWeight: '500',
  },
  value: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  unit: {
    fontSize: 12,
    fontWeight: 'normal',
  },
});

export default WeatherCard;
