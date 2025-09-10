import AsyncStorage from '@react-native-async-storage/async-storage';

export class StorageService {
  static async saveFavorites(favorites) {
    try {
      await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }

  static async getFavorites() {
    try {
      const favorites = await AsyncStorage.getItem('favorites');
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  }

  static async addFavorite(city) {
    try {
      const favorites = await this.getFavorites();
      if (!favorites.find(fav => fav.name === city.name)) {
        favorites.push(city);
        await this.saveFavorites(favorites);
      }
    } catch (error) {
      console.error('Error adding favorite:', error);
    }
  }

  static async removeFavorite(cityName) {
    try {
      const favorites = await this.getFavorites();
      const filtered = favorites.filter(fav => fav.name !== cityName);
      await this.saveFavorites(filtered);
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  }

  static async saveSettings(settings) {
    try {
      await AsyncStorage.setItem('settings', JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }

  static async getSettings() {
    try {
      const settings = await AsyncStorage.getItem('settings');
      return settings ? JSON.parse(settings) : {
        unit: 'celsius',
        notifications: true,
        theme: 'auto'
      };
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        unit: 'celsius',
        notifications: true,
        theme: 'auto'
      };
    }
  }
}

export default StorageService;
