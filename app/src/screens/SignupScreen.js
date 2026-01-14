import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function SignupScreen({ navigation }) {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [phone, setPhone] = useState("");

  const submit = async () => {
    // mock validate
    if (!first.trim() || !last.trim()) return Alert.alert("ผิดพลาด", "กรุณากรอกชื่อ-นามสกุล");
    if (!email.includes("@")) return Alert.alert("ผิดพลาด", "รูปแบบอีเมลไม่ถูกต้อง");
    if (pass.length < 6) return Alert.alert("ผิดพลาด", "รหัสผ่านต้องอย่างน้อย 6 ตัว");
    if (phone && phone.replace(/\D/g, "").length < 9) return Alert.alert("ผิดพลาด", "เบอร์โทรไม่ถูกต้อง");

    Alert.alert("สำเร็จ", "สมัครสมาชิกสำเร็จ (Mock) กรุณา Login");
    navigation.replace("Login");
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 16 }}>Sign up</Text>

      <TextInput placeholder="First name" value={first} onChangeText={setFirst}
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Last name" value={last} onChangeText={setLast}
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none"
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Password (>=6)" value={pass} onChangeText={setPass} secureTextEntry
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10 }} />
      <TextInput placeholder="Phone (optional)" value={phone} onChangeText={setPhone}
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 12 }} />

      <Pressable onPress={submit} style={{ backgroundColor: "#2F6FED", padding: 14, borderRadius: 10 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "700" }}>Sign up</Text>
      </Pressable>
    </View>
  );
}
