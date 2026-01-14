import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "SESSION_USER";

export async function getSession() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function loginMock(email, password) {
  // mock rule: email ต้องมี @ และ password >= 6
  if (!email.includes("@")) throw new Error("อีเมลไม่ถูกต้อง");
  if (!password || password.length < 6) throw new Error("รหัสผ่านต้องมีอย่างน้อย 6 ตัว");
  const user = { id: "u1", email, username: email.split("@")[0] };
  await AsyncStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export async function logoutMock() {
  await AsyncStorage.removeItem(KEY);
}
