import AsyncStorage from "@react-native-async-storage/async-storage";
export const SESSION_KEY = "SESSION_USER";

export async function setSession(user) {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
export async function getSession() {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}
export async function clearSession() {
  await AsyncStorage.removeItem(SESSION_KEY);
}
