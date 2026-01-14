import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

const BLUE = "#2F6FED";

export default function PredictScreen() {
  const [stain, setStain] = useState("Wright Stain");

  const fakePrediction = {
    stain,
    created_at: new Date().toISOString(),
    results: [
      { cell_type: "Neutrophil", cell_count: 45, confidence: 0.90 },
      { cell_type: "Lymphocyte", cell_count: 30, confidence: 0.88 },
    ],
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "800" }}>Select Stain Type</Text>

      <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
        <Pressable
          onPress={() => setStain("Wright Stain")}
          style={{ padding: 12, borderWidth: 1, borderRadius: 12, flex: 1 }}
        >
          <Text style={{ fontWeight: stain === "Wright Stain" ? "800" : "400" }}>Wright Stain</Text>
        </Pressable>

        <Pressable
          onPress={() => setStain("Giemsa Stain")}
          style={{ padding: 12, borderWidth: 1, borderRadius: 12, flex: 1 }}
        >
          <Text style={{ fontWeight: stain === "Giemsa Stain" ? "800" : "400" }}>Giemsa Stain</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() =>
          router.push({
            pathname: "/(tabs)/predict/record",
            params: { prediction: JSON.stringify(fakePrediction) },
          })
        }
        style={{ marginTop: 18, backgroundColor: BLUE, padding: 14, borderRadius: 12 }}
      >
        <Text style={{ color: "white", textAlign: "center", fontWeight: "800" }}>
          Predict All (Mock) → Record
        </Text>
      </Pressable>
    </View>
  );
}
