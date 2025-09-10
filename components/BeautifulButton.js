import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const BeautifulButton = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  icon,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  style,
  textStyle,
  gradient = true,
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          gradientColors: ['#667eea', '#764ba2'],
          textColor: 'white',
          iconColor: 'white',
        };
      case 'secondary':
        return {
          gradientColors: ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)'],
          textColor: 'white',
          iconColor: 'white',
        };
      case 'success':
        return {
          gradientColors: ['#4CAF50', '#45a049'],
          textColor: 'white',
          iconColor: 'white',
        };
      case 'warning':
        return {
          gradientColors: ['#FF9800', '#F57C00'],
          textColor: 'white',
          iconColor: 'white',
        };
      case 'danger':
        return {
          gradientColors: ['#F44336', '#D32F2F'],
          textColor: 'white',
          iconColor: 'white',
        };
      default:
        return {
          gradientColors: ['#667eea', '#764ba2'],
          textColor: 'white',
          iconColor: 'white',
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: 8,
          paddingHorizontal: 16,
          fontSize: 14,
          iconSize: 16,
        };
      case 'large':
        return {
          paddingVertical: 16,
          paddingHorizontal: 32,
          fontSize: 18,
          iconSize: 24,
        };
      default:
        return {
          paddingVertical: 12,
          paddingHorizontal: 24,
          fontSize: 16,
          iconSize: 20,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  const ButtonContent = () => (
    <View style={[styles.buttonContent, sizeStyles]}>
      {icon && iconPosition === 'left' && (
        <Ionicons 
          name={icon} 
          size={sizeStyles.iconSize} 
          color={variantStyles.iconColor} 
          style={styles.iconLeft}
        />
      )}
      {loading ? (
        <Animatable.View animation="rotate" iterationCount="infinite">
          <Ionicons 
            name="refresh" 
            size={sizeStyles.iconSize} 
            color={variantStyles.iconColor} 
          />
        </Animatable.View>
      ) : (
        <Text style={[styles.text, { color: variantStyles.textColor, fontSize: sizeStyles.fontSize }, textStyle]}>
          {title}
        </Text>
      )}
      {icon && iconPosition === 'right' && (
        <Ionicons 
          name={icon} 
          size={sizeStyles.iconSize} 
          color={variantStyles.iconColor} 
          style={styles.iconRight}
        />
      )}
    </View>
  );

  return (
    <Animatable.View animation="pulse" delay={0}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[styles.container, style]}
        {...props}
      >
        {gradient ? (
          <LinearGradient
            colors={disabled ? ['#ccc', '#999'] : variantStyles.gradientColors}
            style={[styles.button, sizeStyles]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <ButtonContent />
          </LinearGradient>
        ) : (
          <View style={[styles.button, sizeStyles, { backgroundColor: variantStyles.gradientColors[0] }]}>
            <ButtonContent />
          </View>
        )}
      </TouchableOpacity>
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  button: {
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});

export default BeautifulButton;
