import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { loginMock } from "../store/auth";

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    try {
      if (!email.trim() || !password.trim()) {
        Alert.alert("ผิดพลาด", "กรุณากรอกอีเมลและรหัสผ่าน");
        return;
      }
      const user = await loginMock(email.trim(), password);
      onLogin(user);
    } catch (e) {
      Alert.alert("เข้าสู่ระบบไม่สำเร็จ", e.message);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 16 }}>Login</Text>

      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 12 }}
      />

      <Pressable onPress={submit} style={{ backgroundColor: "#2F6FED", padding: 14, borderRadius: 10 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "700" }}>Login</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Signup")} style={{ marginTop: 14 }}>
        <Text style={{ textAlign: "center" }}>
          Don't have an account? <Text style={{ color: "#2F6FED", fontWeight: "700" }}>Sign up</Text>
        </Text>
      </Pressable>
    </View>
  );
}
