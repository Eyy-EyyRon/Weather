import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const { width, height } = Dimensions.get('window');

// Rain Animation Component
const RainAnimation = ({ intensity = 'medium' }) => {
  const rainDrops = Array.from({ length: intensity === 'heavy' ? 50 : intensity === 'light' ? 20 : 30 }, (_, i) => i);
  
  return (
    <View style={styles.rainContainer}>
      {rainDrops.map((_, index) => (
        <Animatable.View
          key={index}
          animation={{
            0: { translateY: -50, opacity: 0 },
            1: { translateY: height + 50, opacity: 1 }
          }}
          duration={2000 + Math.random() * 1000}
          iterationCount="infinite"
          delay={Math.random() * 2000}
          style={[
            styles.rainDrop,
            {
              left: Math.random() * width,
              width: intensity === 'heavy' ? 3 : 2,
              height: intensity === 'heavy' ? 20 : 15,
            }
          ]}
        />
      ))}
    </View>
  );
};

// Snow Animation Component
const SnowAnimation = ({ intensity = 'medium' }) => {
  const snowFlakes = Array.from({ length: intensity === 'heavy' ? 40 : intensity === 'light' ? 15 : 25 }, (_, i) => i);
  
  return (
    <View style={styles.snowContainer}>
      {snowFlakes.map((_, index) => (
        <Animatable.View
          key={index}
          animation={{
            0: { translateY: -30, translateX: 0, opacity: 0, rotate: '0deg' },
            1: { 
              translateY: height + 30, 
              translateX: Math.random() * 100 - 50, 
              opacity: 1, 
              rotate: '360deg' 
            }
          }}
          duration={3000 + Math.random() * 2000}
          iterationCount="infinite"
          delay={Math.random() * 3000}
          style={[
            styles.snowFlake,
            {
              left: Math.random() * width,
              fontSize: intensity === 'heavy' ? 16 : intensity === 'light' ? 12 : 14,
            }
          ]}
        >
          <Ionicons name="snow" size={intensity === 'heavy' ? 16 : intensity === 'light' ? 12 : 14} color="white" />
        </Animatable.View>
      ))}
    </View>
  );
};

// Cloud Animation Component
const CloudAnimation = ({ type = 'cloudy' }) => {
  const clouds = Array.from({ length: type === 'stormy' ? 8 : 5 }, (_, i) => i);
  
  return (
    <View style={styles.cloudContainer}>
      {clouds.map((_, index) => (
        <Animatable.View
          key={index}
          animation={{
            0: { translateX: -100, opacity: 0.3 },
            0.5: { translateX: width / 2, opacity: 0.8 },
            1: { translateX: width + 100, opacity: 0.3 }
          }}
          duration={8000 + Math.random() * 4000}
          iterationCount="infinite"
          delay={Math.random() * 5000}
          style={[
            styles.cloud,
            {
              top: Math.random() * (height * 0.3) + 50,
              fontSize: type === 'stormy' ? 40 : 30,
            }
          ]}
        >
          <Ionicons 
            name={type === 'stormy' ? 'thunderstorm' : 'cloudy'} 
            size={type === 'stormy' ? 40 : 30} 
            color="rgba(255,255,255,0.6)" 
          />
        </Animatable.View>
      ))}
    </View>
  );
};

// Sun Animation Component
const SunAnimation = ({ intensity = 'medium' }) => {
  const sunRays = Array.from({ length: 8 }, (_, i) => i);
  
  return (
    <View style={styles.sunContainer}>
      <Animatable.View
        animation="rotate"
        iterationCount="infinite"
        duration={20000}
        style={styles.sunRays}
      >
        {sunRays.map((_, index) => (
          <View
            key={index}
            style={[
              styles.sunRay,
              {
                transform: [{ rotate: `${index * 45}deg` }],
                opacity: intensity === 'strong' ? 0.8 : 0.5,
              }
            ]}
          />
        ))}
      </Animatable.View>
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        duration={3000}
        style={styles.sun}
      >
        <Ionicons 
          name="sunny" 
          size={intensity === 'strong' ? 60 : 50} 
          color="#FFD700" 
        />
      </Animatable.View>
    </View>
  );
};

// Wind Animation Component
const WindAnimation = ({ intensity = 'medium' }) => {
  const windLines = Array.from({ length: intensity === 'strong' ? 15 : 10 }, (_, i) => i);
  
  return (
    <View style={styles.windContainer}>
      {windLines.map((_, index) => (
        <Animatable.View
          key={index}
          animation={{
            0: { translateX: -50, opacity: 0 },
            0.5: { translateX: width / 2, opacity: 0.6 },
            1: { translateX: width + 50, opacity: 0 }
          }}
          duration={2000 + Math.random() * 1000}
          iterationCount="infinite"
          delay={Math.random() * 2000}
          style={[
            styles.windLine,
            {
              top: Math.random() * height,
              height: intensity === 'strong' ? 2 : 1,
              width: intensity === 'strong' ? 40 : 30,
            }
          ]}
        />
      ))}
    </View>
  );
};

// Main Weather Animation Component
const WeatherAnimations = ({ weatherCondition, intensity = 'medium' }) => {
  const getAnimationComponent = () => {
    switch (weatherCondition?.toLowerCase()) {
      case 'rain':
      case 'drizzle':
      case 'shower rain':
        return <RainAnimation intensity={intensity} />;
      
      case 'snow':
      case 'snowy':
        return <SnowAnimation intensity={intensity} />;
      
      case 'clouds':
      case 'cloudy':
      case 'overcast':
        return <CloudAnimation type="cloudy" />;
      
      case 'thunderstorm':
      case 'stormy':
        return (
          <View>
            <CloudAnimation type="stormy" />
            <RainAnimation intensity="heavy" />
          </View>
        );
      
      case 'clear':
      case 'sunny':
      case 'sun':
        return <SunAnimation intensity={intensity} />;
      
      case 'wind':
      case 'windy':
        return <WindAnimation intensity={intensity} />;
      
      case 'mist':
      case 'fog':
      case 'haze':
        return <CloudAnimation type="cloudy" />;
      
      default:
        return null;
    }
  };

  return (
    <View style={styles.animationContainer}>
      {getAnimationComponent()}
    </View>
  );
};

const styles = StyleSheet.create({
  animationContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    pointerEvents: 'none',
  },
  rainContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  rainDrop: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 1,
  },
  snowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  snowFlake: {
    position: 'absolute',
  },
  cloudContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cloud: {
    position: 'absolute',
  },
  sunContainer: {
    position: 'absolute',
    top: '20%',
    right: '10%',
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sunRays: {
    position: 'absolute',
    width: 80,
    height: 80,
  },
  sunRay: {
    position: 'absolute',
    width: 3,
    height: 20,
    backgroundColor: '#FFD700',
    borderRadius: 2,
    top: 0,
    left: '50%',
    marginLeft: -1.5,
  },
  sun: {
    zIndex: 2,
  },
  windContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  windLine: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderRadius: 1,
  },
});

export default WeatherAnimations;
