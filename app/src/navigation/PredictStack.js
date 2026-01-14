import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PredictScreen from "../screens/PredictScreen";
import RecordScreen from "../screens/RecordScreen";

const Stack = createNativeStackNavigator();

export default function PredictStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PredictMain" component={PredictScreen} options={{ title: "Predict" }} />
      <Stack.Screen name="Record" component={RecordScreen} options={{ title: "Record" }} />
    </Stack.Navigator>
  );
}
