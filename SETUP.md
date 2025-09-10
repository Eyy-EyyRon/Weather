# Weather App Setup Guide 🌤️

This guide will help you set up the Weather App with real weather data from OpenWeatherMap API.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- A free OpenWeatherMap API key

## Step 1: Get Your API Key

1. Go to [OpenWeatherMap API](https://openweathermap.org/api)
2. Click "Sign Up" to create a free account
3. Verify your email address
4. Go to the "API keys" section in your account
5. Copy your API key (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

## Step 2: Configure the API Key

1. Open `config/api.js` in your project
2. Replace `YOUR_API_KEY_HERE` with your actual API key:

```javascript
export const API_CONFIG = {
  OPENWEATHER_API_KEY: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6', // Your actual key here
  // ... rest of config
};
```

## Step 3: Install Dependencies

```bash
# Windows
install.bat

# Mac/Linux
chmod +x install.sh
./install.sh

# Or manually
npm install
```

## Step 4: Start the App

```bash
npm start
# or
expo start
```

## Step 5: Test the App

1. **Location Weather**: The app will automatically get your location and show weather data
2. **City Search**: Try searching for different cities like "London", "Tokyo", "New York"
3. **Forecast**: Check the 5-day forecast at the bottom

## Troubleshooting

### API Key Issues
- Make sure your API key is correct and active
- Check that you've replaced `YOUR_API_KEY_HERE` in `config/api.js`
- Verify your OpenWeatherMap account is activated

### Location Issues
- Grant location permissions when prompted
- Make sure location services are enabled on your device
- The app will fall back to mock data if location fails

### Network Issues
- Check your internet connection
- The app will show mock data if the API is unavailable
- Check the console for error messages

## API Limits

The free OpenWeatherMap plan includes:
- 1,000 API calls per day
- 60 calls per minute
- Current weather and 5-day forecast

This is more than enough for personal use and testing.

## Features Available with Real Data

✅ **Current Weather**: Real-time temperature, humidity, wind, pressure
✅ **Location-based**: Automatic weather for your current location
✅ **City Search**: Search any city worldwide
✅ **5-Day Forecast**: Extended weather forecast
✅ **Weather Icons**: Accurate icons based on real conditions
✅ **Error Handling**: Graceful fallbacks if API fails

## Next Steps

Once you have the basic setup working, you can:

1. **Customize Units**: Change temperature units in `config/api.js`
2. **Add More Features**: Implement favorites, settings, etc.
3. **Deploy**: Build and deploy to app stores
4. **Extend**: Add more weather data like UV index, air quality, etc.

## Support

If you encounter any issues:

1. Check the console for error messages
2. Verify your API key is correct
3. Test with a simple city search first
4. Check your internet connection

The app is designed to work with mock data as a fallback, so it should always be functional even without the API key.

---

Happy weather tracking! 🌤️
