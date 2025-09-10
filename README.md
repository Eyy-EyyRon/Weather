# Weather App 🌤️

A beautiful and modern React Native weather application with real-time weather data, location services, and a stunning UI.

## Features

- 🌍 **Current Location Weather** - Get weather data for your current location
- 🔍 **City Search** - Search for weather in any city worldwide
- 📊 **Detailed Weather Info** - Humidity, wind speed, pressure, visibility, UV index
- 📅 **5-Day Forecast** - Extended weather forecast
- 🎨 **Beautiful UI** - Modern gradient backgrounds and smooth animations
- 📱 **Responsive Design** - Works on both iOS and Android

## Screenshots

The app features:
- Gradient backgrounds that change based on weather conditions
- Smooth animations and transitions
- Clean, modern interface
- Real-time weather data display
- Interactive search functionality

## Installation

1. **Prerequisites**
   - Node.js (v14 or higher)
   - npm or yarn
   - Expo CLI (`npm install -g expo-cli`)
   - iOS Simulator (for iOS development) or Android Studio (for Android development)

2. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd Weather
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on Device/Simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## Configuration

### Weather API Setup

To get real weather data, you'll need to:

1. Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
2. Replace `YOUR_API_KEY_HERE` in `config/api.js` with your actual API key
3. The app will automatically use real data once the API key is configured

**Quick Setup:**
1. Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Open `config/api.js` and replace `YOUR_API_KEY_HERE` with your key
3. Run `npm start` and enjoy real weather data!

**Note:** The app works with mock data by default, so you can test it immediately without an API key.

### Location Permissions

The app requests location permissions to get weather data for your current location. Make sure to:
- Grant location permissions when prompted
- Enable location services on your device

## Project Structure

```
Weather/
├── App.js                 # Main application component
├── components/            # Reusable UI components
│   ├── WeatherCard.js    # Weather detail cards
│   ├── ForecastItem.js   # Individual forecast items
│   └── SearchBar.js      # City search input
├── services/             # API and business logic
│   └── WeatherService.js # Weather data service
├── package.json          # Dependencies and scripts
├── app.json             # Expo configuration
└── README.md            # This file
```

## Dependencies

- **expo** - React Native framework
- **expo-location** - Location services
- **expo-linear-gradient** - Gradient backgrounds
- **react-native-vector-icons** - Icon library
- **react-native-animatable** - Animations
- **react-native-reanimated** - Advanced animations

## Customization

### Adding New Weather Conditions

1. Update the `getGradientColors` function in `App.js` to add new gradient colors
2. Add new weather icons to the `getWeatherIcon` function
3. Update the mock data in `WeatherService.js` to include new conditions

### Styling

The app uses a modular styling approach. You can customize:
- Colors in the gradient functions
- Card styles in component files
- Typography and spacing in StyleSheet objects

## API Integration

The app now supports real weather data through OpenWeatherMap API:

✅ **Real-time Data**: Current weather and 5-day forecast
✅ **Location Services**: Automatic weather for your location
✅ **City Search**: Search any city worldwide
✅ **Error Handling**: Graceful fallbacks to mock data
✅ **Easy Setup**: Just add your API key to `config/api.js`

**API Features:**
- Free tier: 1,000 calls/day, 60 calls/minute
- Current weather and 5-day forecast
- Multiple weather conditions and icons
- Automatic unit conversion (metric/imperial)
- Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions, please:
1. Check the troubleshooting section below
2. Search existing issues
3. Create a new issue with detailed information

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `expo start -c`
2. **Location not working**: Check device permissions and location services
3. **Build errors**: Ensure all dependencies are installed correctly
4. **API errors**: Verify your API key and internet connection

### Performance Tips

- Use the production build for better performance
- Implement proper error boundaries
- Add loading states for better UX
- Consider implementing offline functionality

---

Built with ❤️ using React Native and Expo
