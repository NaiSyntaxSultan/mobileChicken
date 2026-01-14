import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, router, usePathname } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

type User = { email: string; username?: string } | null;

type AuthCtx = {
  user: User;
  setUser: (u: User) => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx | null>(null);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthContext missing");
  return ctx;
};

const SESSION_KEY = "SESSION_USER";

export default function RootLayout() {
  const pathname = usePathname();

  const [booting, setBooting] = useState(true);
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(SESSION_KEY);
      setUser(raw ? JSON.parse(raw) : null);
      setBooting(false);
    })();
  }, []);

  useEffect(() => {
    if (booting) return;

    const target = user ? "/(tabs)/home" : "/(auth)/login";
    if (pathname !== target) {
      router.replace(target);
    }
  }, [booting, user, pathname]);

  const logout = async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
    router.replace("/(auth)/login");
  };

  if (booting) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      <Stack screenOptions={{ headerShown: false }} />
    </AuthContext.Provider>
  );
}
