import * as Location from 'expo-location';
export const getCurrentLocation = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return { permissionDenied: true, label: 'Location permission not granted' };
    const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return { latitude: position.coords.latitude, longitude: position.coords.longitude, label: `${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}` };
  } catch {
    return { error: true, label: 'Unable to read current location' };
  }
};
