import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { addHistory } from "../store/mockDb";

const BLUE = "#2F6FED";

export default function RecordScreen() {
  const params = useLocalSearchParams();
  const prediction = useMemo(() => {
    try { return JSON.parse(params.prediction || "{}"); } catch { return {}; }
  }, [params.prediction]);

  const [chickenId, setChickenId] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");

  const save = async () => {
    if (!chickenId.trim()) return Alert.alert("Error", "กรุณากรอก Chicken ID");
    const a = Number(age), w = Number(weight);
    if (!age.trim() || Number.isNaN(a) || a <= 0) return Alert.alert("Error", "Age ต้องเป็นตัวเลขมากกว่า 0");
    if (!weight.trim() || Number.isNaN(w) || w <= 0) return Alert.alert("Error", "Weight ต้องเป็นตัวเลขมากกว่า 0");

    await addHistory({
      id: Date.now().toString(),
      chicken_id: chickenId.trim(),
      age: a,
      weight: w,
      note: note.trim(),
      prediction,
    });

    Alert.alert("Saved", "บันทึกสำเร็จ ไปดูที่หน้า History");
    router.replace("/(tabs)/history");
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "800" }}>Results of the Analysis</Text>
      <Text style={{ marginTop: 6 }}>Stain: {prediction?.stain || "-"}</Text>

      <View style={{ marginTop: 12, borderWidth: 1, borderRadius: 12, padding: 12 }}>
        {(prediction?.results || []).map((r, i) => (
          <Text key={i}>
            {r.cell_type} = {r.cell_count} (conf {r.confidence})
          </Text>
        ))}
      </View>

      <TextInput placeholder="Chicken ID" value={chickenId} onChangeText={setChickenId}
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 14 }} />
      <TextInput placeholder="Age" value={age} onChangeText={setAge} keyboardType="numeric"
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 10 }} />
      <TextInput placeholder="Weight" value={weight} onChangeText={setWeight} keyboardType="numeric"
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 10 }} />
      <TextInput placeholder="Note" value={note} onChangeText={setNote}
        style={{ borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 10 }} />

      <Pressable onPress={save} style={{ marginTop: 14, backgroundColor: BLUE, padding: 14, borderRadius: 12 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "800" }}>Save & Share</Text>
      </Pressable>
    </View>
  );
}
