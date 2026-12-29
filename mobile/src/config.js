import Constants from "expo-constants";
import { Platform } from "react-native";

const PORT = 3000;

// Expo Go knows the IP of the PC running Metro: the backend runs on that same PC.
function getHost() {
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) return hostUri.split(":")[0];
  return Platform.OS === "android" ? "10.0.2.2" : "localhost";
}

// Override with EXPO_PUBLIC_API_URL if needed (e.g. tunnel mode)
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL || `http://${getHost()}:${PORT}/api`;
