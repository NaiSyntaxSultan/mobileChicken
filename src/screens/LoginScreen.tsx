import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { useAuth } from "../../app/_layout";
import { setSession } from "../store/auth";

const BLUE = "#2F6FED";

export default function LoginScreen() {
  const { setUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    if (!email.trim() || !password.trim()) return Alert.alert("Error", "กรุณากรอกอีเมลและรหัสผ่าน");
    if (!email.includes("@")) return Alert.alert("Error", "อีเมลไม่ถูกต้อง");
    if (password.length < 6) return Alert.alert("Error", "รหัสผ่านต้องมีอย่างน้อย 6 ตัว");

    const user = { email: email.trim(), username: email.trim().split("@")[0] };
    await setSession(user);
    setUser(user);
    router.replace("/(tabs)/home");
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 30, fontWeight: "800", marginBottom: 14 }}>Login</Text>

      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 12 }}
      />

      <Pressable onPress={submit} style={{ backgroundColor: BLUE, padding: 14, borderRadius: 12 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "800" }}>Login</Text>
      </Pressable>

      <View style={{ marginTop: 14, alignItems: "center" }}>
        <Text>
          Don't have an account?{" "}
          <Link href="/(auth)/signup" style={{ color: BLUE, fontWeight: "800" }}>
            Sign up
          </Link>
        </Text>
      </View>
    </View>
  );
}
