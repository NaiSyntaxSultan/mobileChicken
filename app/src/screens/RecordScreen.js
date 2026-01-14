import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { addHistory } from "../store/mockDb";

export default function RecordScreen({ route, navigation }) {
  const { prediction } = route.params;

  const [chickenId, setChickenId] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");

  const save = async () => {
    if (!chickenId.trim()) return Alert.alert("ผิดพลาด", "กรุณากรอก Chicken ID");
    const a = Number(age);
    const w = Number(weight);
    if (!age.trim() || Number.isNaN(a) || a <= 0) return Alert.alert("ผิดพลาด", "Age ต้องเป็นตัวเลขมากกว่า 0");
    if (!weight.trim() || Number.isNaN(w) || w <= 0) return Alert.alert("ผิดพลาด", "Weight ต้องเป็นตัวเลขมากกว่า 0");

    await addHistory({
      id: Date.now().toString(),
      chicken_id: chickenId.trim(),
      age: a,
      weight: w,
      note: note.trim(),
      prediction,
    });

    Alert.alert("บันทึกสำเร็จ", "ไปดูที่หน้า History ได้เลย");
    navigation.navigate("History");
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>Results of the Analysis</Text>
      <Text style={{ marginTop: 8 }}>Stain: {prediction.stain}</Text>

      <View style={{ marginTop: 16, borderWidth: 1, borderRadius: 10, padding: 12 }}>
        {prediction.results.map((r, idx) => (
          <Text key={idx}>{r.cell_type} = {r.cell_count} (conf {r.confidence})</Text>
        ))}
      </View>

      <TextInput placeholder="Chicken ID" value={chickenId} onChangeText={setChickenId}
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginTop: 16 }} />
      <TextInput placeholder="Age" value={age} onChangeText={setAge} keyboardType="numeric"
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginTop: 10 }} />
      <TextInput placeholder="Weight" value={weight} onChangeText={setWeight} keyboardType="numeric"
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginTop: 10 }} />
      <TextInput placeholder="Note (optional)" value={note} onChangeText={setNote}
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginTop: 10 }} />

      <Pressable onPress={save} style={{ marginTop: 14, backgroundColor: "#2F6FED", padding: 14, borderRadius: 10 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "700" }}>Save & Share</Text>
      </Pressable>
    </View>
  );
}
