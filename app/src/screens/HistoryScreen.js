import { useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { clearHistory, getHistory } from "../store/mockDb";

export default function HistoryScreen() {
  const [items, setItems] = useState([]);

  const load = async () => setItems(await getHistory());

  useEffect(() => { load(); }, []);
 
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 10 }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>History</Text>
        <Pressable onPress={async () => { await clearHistory(); load(); }}>
          <Text style={{ color: "red" }}>Clear</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        ListEmptyComponent={<Text>ยังไม่มีประวัติ</Text>}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10 }}>
            <Text style={{ fontWeight: "700" }}>{item.chicken_id}</Text>
            <Text>Age: {item.age} | Weight: {item.weight}</Text>
            <Text>Stain: {item.prediction?.stain}</Text>
            <Text numberOfLines={1}>Note: {item.note || "-"}</Text>
          </View>
        )}
      />
    </View>
  );
}
