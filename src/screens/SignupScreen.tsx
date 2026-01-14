import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

const BLUE = "#2F6FED";

export default function SignupScreen() {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [phone, setPhone] = useState("");

  const submit = async () => {
    if (!first.trim() || !last.trim()) return Alert.alert("Error", "กรุณากรอกชื่อ-นามสกุล");
    if (!email.includes("@")) return Alert.alert("Error", "รูปแบบอีเมลไม่ถูกต้อง");
    if (pass.length < 6) return Alert.alert("Error", "รหัสผ่านต้องอย่างน้อย 6 ตัว");
    if (phone && phone.replace(/\D/g, "").length < 9) return Alert.alert("Error", "เบอร์โทรไม่ถูกต้อง");

    Alert.alert("Success", "สมัครสมาชิกสำเร็จ (Mock) กรุณา Login");
    router.replace("/(auth)/login");
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 30, fontWeight: "800", marginBottom: 14 }}>Sign up</Text>

      <TextInput placeholder="First name" value={first} onChangeText={setFirst}
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Last name" value={last} onChangeText={setLast}
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none"
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Password (>=6)" value={pass} onChangeText={setPass} secureTextEntry
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Phone (optional)" value={phone} onChangeText={setPhone}
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 12 }} />

      <Pressable onPress={submit} style={{ backgroundColor: BLUE, padding: 14, borderRadius: 12 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "800" }}>Sign up</Text>
      </Pressable>
    </View>
  );
}
