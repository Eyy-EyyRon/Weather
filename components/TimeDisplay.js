import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const TimeDisplay = ({ 
  timezone, 
  sunrise, 
  sunset, 
  currentTime, 
  style 
}) => {
  const [time, setTime] = useState(new Date());
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const hour = time.getHours();
    if (hour < 12) {
      setGreeting('Good Morning');
    } else if (hour < 17) {
      setGreeting('Good Afternoon');
    } else {
      setGreeting('Good Evening');
    }
  }, [time]);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTimeOfDay = () => {
    const hour = time.getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
  };

  const getTimeIcon = () => {
    const timeOfDay = getTimeOfDay();
    switch (timeOfDay) {
      case 'morning': return 'sunny';
      case 'afternoon': return 'sunny';
      case 'evening': return 'moon';
      case 'night': return 'moon';
      default: return 'time';
    }
  };

  const getTimeColor = () => {
    const timeOfDay = getTimeOfDay();
    switch (timeOfDay) {
      case 'morning': return '#FFD700';
      case 'afternoon': return '#FFA500';
      case 'evening': return '#FF6B6B';
      case 'night': return '#4A90E2';
      default: return '#FFFFFF';
    }
  };

  return (
    <Animatable.View 
      animation="fadeInDown" 
      delay={200}
      style={[styles.container, style]}
    >
      <View style={styles.header}>
        <Ionicons 
          name={getTimeIcon()} 
          size={24} 
          color={getTimeColor()} 
        />
        <Text style={[styles.greeting, { color: getTimeColor() }]}>
          {greeting}
        </Text>
      </View>
      
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>
          {formatTime(time)}
        </Text>
        <Text style={styles.dateText}>
          {formatDate(time)}
        </Text>
      </View>

      {(sunrise || sunset) && (
        <View style={styles.sunTimes}>
          {sunrise && (
            <View style={styles.sunTime}>
              <Ionicons name="sunny" size={16} color="#FFD700" />
              <Text style={styles.sunTimeText}>
                Sunrise: {sunrise}
              </Text>
            </View>
          )}
          {sunset && (
            <View style={styles.sunTime}>
              <Ionicons name="moon" size={16} color="#4A90E2" />
              <Text style={styles.sunTimeText}>
                Sunset: {sunset}
              </Text>
            </View>
          )}
        </View>
      )}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  timeContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  timeText: {
    fontSize: 36,
    fontWeight: '300',
    color: 'white',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    fontFamily: 'monospace',
  },
  dateText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
    textAlign: 'center',
  },
  sunTimes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  sunTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sunTimeText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginLeft: 8,
    fontWeight: '500',
  },
});

export default TimeDisplay;
