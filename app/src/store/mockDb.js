import AsyncStorage from "@react-native-async-storage/async-storage";
const HKEY = "HISTORY_ITEMS";

export async function addHistory(item) {
  const raw = await AsyncStorage.getItem(HKEY);
  const arr = raw ? JSON.parse(raw) : [];
  arr.unshift(item);
  await AsyncStorage.setItem(HKEY, JSON.stringify(arr));
}

export async function getHistory() {
  const raw = await AsyncStorage.getItem(HKEY);
  return raw ? JSON.parse(raw) : [];
}

export async function clearHistory() {
  await AsyncStorage.removeItem(HKEY);
}
