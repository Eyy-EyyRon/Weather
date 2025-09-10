import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const FavoriteButton = ({ isFavorite, onToggle, size = 24 }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    setIsPressed(true);
    onToggle();
    setTimeout(() => setIsPressed(false), 200);
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Animatable.View
        animation={isPressed ? "pulse" : null}
        iterationCount={1}
      >
        <Ionicons 
          name={isFavorite ? "heart" : "heart-outline"} 
          size={size} 
          color={isFavorite ? "#FF6B6B" : "rgba(255,255,255,0.7)"} 
        />
      </Animatable.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
});

export default FavoriteButton;
