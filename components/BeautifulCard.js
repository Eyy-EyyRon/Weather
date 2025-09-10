import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const BeautifulCard = ({ 
  children, 
  style, 
  gradient = false, 
  gradientColors = ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)'],
  shadow = true,
  animation = 'fadeInUp',
  delay = 0,
  onPress,
  ...props 
}) => {
  const CardContent = () => (
    <View style={[styles.card, shadow && styles.shadow, style]} {...props}>
      {children}
    </View>
  );

  const AnimatedCard = () => (
    <Animatable.View animation={animation} delay={delay}>
      {gradient ? (
        <LinearGradient
          colors={gradientColors}
          style={[styles.card, shadow && styles.shadow, style]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {children}
        </LinearGradient>
      ) : (
        <CardContent />
      )}
    </Animatable.View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <AnimatedCard />
      </TouchableOpacity>
    );
  }

  return <AnimatedCard />;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(20px)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
});

export default BeautifulCard;
