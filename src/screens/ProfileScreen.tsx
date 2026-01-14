import { Pressable, Text, View } from "react-native";
import { useAuth } from "../../app/_layout";

const BLUE = "#2F6FED";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "800" }}>My Profile</Text>
      <View style={{ marginTop: 12, borderWidth: 1, borderRadius: 12, padding: 12 }}>
        <Text style={{ fontWeight: "800" }}>{user?.username || "-"}</Text>
        <Text>{user?.email || "-"}</Text>
      </View>

      <Pressable onPress={logout} style={{ marginTop: 16, backgroundColor: BLUE, padding: 14, borderRadius: 12 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "800" }}>Logout</Text>
      </Pressable>
    </View>
  );
}
