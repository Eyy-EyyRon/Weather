import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const SettingsModal = ({ visible, onClose }) => {
  const [notifications, setNotifications] = useState(true);
  const [unit, setUnit] = useState('celsius');
  const [theme, setTheme] = useState('auto');

  const handleSave = () => {
    // In a real app, save settings to AsyncStorage
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animatable.View animation="slideInUp" style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Settings</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content}>
            {/* Notifications */}
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="notifications" size={24} color="#666" />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Notifications</Text>
                  <Text style={styles.settingDescription}>Weather alerts and updates</Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={notifications ? '#f5dd4b' : '#f4f3f4'}
              />
            </View>

            {/* Temperature Unit */}
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="thermometer" size={24} color="#666" />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Temperature Unit</Text>
                  <Text style={styles.settingDescription}>Celsius or Fahrenheit</Text>
                </View>
              </View>
              <View style={styles.unitButtons}>
                <TouchableOpacity
                  style={[styles.unitButton, unit === 'celsius' && styles.unitButtonActive]}
                  onPress={() => setUnit('celsius')}
                >
                  <Text style={[styles.unitButtonText, unit === 'celsius' && styles.unitButtonTextActive]}>
                    °C
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.unitButton, unit === 'fahrenheit' && styles.unitButtonActive]}
                  onPress={() => setUnit('fahrenheit')}
                >
                  <Text style={[styles.unitButtonText, unit === 'fahrenheit' && styles.unitButtonTextActive]}>
                    °F
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Theme */}
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="color-palette" size={24} color="#666" />
                <View style={styles.settingText}>
                  <Text style={styles.settingTitle}>Theme</Text>
                  <Text style={styles.settingDescription}>App appearance</Text>
                </View>
              </View>
              <View style={styles.themeButtons}>
                {['auto', 'light', 'dark'].map((themeOption) => (
                  <TouchableOpacity
                    key={themeOption}
                    style={[styles.themeButton, theme === themeOption && styles.themeButtonActive]}
                    onPress={() => setTheme(themeOption)}
                  >
                    <Text style={[styles.themeButtonText, theme === themeOption && styles.themeButtonTextActive]}>
                      {themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save Settings</Text>
            </TouchableOpacity>
          </View>
        </Animatable.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 5,
  },
  content: {
    padding: 20,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 15,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
  },
  unitButtons: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 2,
  },
  unitButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  unitButtonActive: {
    backgroundColor: '#007AFF',
  },
  unitButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  unitButtonTextActive: {
    color: 'white',
  },
  themeButtons: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 2,
  },
  themeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  themeButtonActive: {
    backgroundColor: '#007AFF',
  },
  themeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  themeButtonTextActive: {
    color: 'white',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsModal;
