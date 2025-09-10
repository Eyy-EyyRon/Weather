import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const LocationDisplay = ({ 
  location, 
  coordinates, 
  accuracy, 
  onRefresh, 
  isLoading = false,
  hasPermission = true 
}) => {
  const formatCoordinates = (lat, lon) => {
    if (!lat || !lon) return 'Unknown';
    return `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  };

  const getAccuracyText = (accuracy) => {
    if (!accuracy) return '';
    if (accuracy < 10) return 'Very High';
    if (accuracy < 50) return 'High';
    if (accuracy < 100) return 'Medium';
    return 'Low';
  };

  const getAccuracyColor = (accuracy) => {
    if (!accuracy) return '#666';
    if (accuracy < 10) return '#4CAF50';
    if (accuracy < 50) return '#8BC34A';
    if (accuracy < 100) return '#FF9800';
    return '#F44336';
  };

  return (
    <Animatable.View 
      animation="fadeInDown" 
      delay={300}
      style={styles.container}
    >
      <View style={styles.locationInfo}>
        <View style={styles.locationHeader}>
          <Ionicons name="location" size={20} color="rgba(255,255,255,0.8)" />
          <Text style={styles.locationLabel}>Current Location</Text>
          {isLoading && (
            <Animatable.View animation="rotate" iterationCount="infinite">
              <Ionicons name="refresh" size={16} color="rgba(255,255,255,0.8)" />
            </Animatable.View>
          )}
        </View>
        
        <Text style={styles.locationName}>{location || 'Getting location...'}</Text>
        
        {coordinates && (
          <View style={styles.coordinatesContainer}>
            <Text style={styles.coordinates}>
              {formatCoordinates(coordinates.latitude, coordinates.longitude)}
            </Text>
            {accuracy && (
              <View style={styles.accuracyContainer}>
                <View 
                  style={[
                    styles.accuracyDot, 
                    { backgroundColor: getAccuracyColor(accuracy) }
                  ]} 
                />
                <Text style={[styles.accuracyText, { color: getAccuracyColor(accuracy) }]}>
                  {getAccuracyText(accuracy)} accuracy
                </Text>
              </View>
            )}
          </View>
        )}

        {!hasPermission && (
          <View style={styles.permissionWarning}>
            <Ionicons name="warning" size={16} color="#FF9800" />
            <Text style={styles.permissionText}>
              Location permission required for accurate weather
            </Text>
          </View>
        )}
      </View>

      {onRefresh && (
        <TouchableOpacity 
          style={styles.refreshButton} 
          onPress={onRefresh}
          disabled={isLoading}
        >
          <Ionicons 
            name="refresh" 
            size={20} 
            color={isLoading ? "rgba(255,255,255,0.5)" : "white"} 
          />
        </TouchableOpacity>
      )}
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    backdropFilter: 'blur(10px)',
  },
  locationInfo: {
    flex: 1,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  locationLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginLeft: 8,
    fontWeight: '500',
  },
  locationName: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  coordinatesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  coordinates: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontFamily: 'monospace',
  },
  accuracyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accuracyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  accuracyText: {
    fontSize: 11,
    fontWeight: '500',
  },
  permissionWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: 'rgba(255,152,0,0.2)',
    padding: 8,
    borderRadius: 8,
  },
  permissionText: {
    color: '#FF9800',
    fontSize: 12,
    marginLeft: 5,
    flex: 1,
  },
  refreshButton: {
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    marginLeft: 10,
  },
});

export default LocationDisplay;
