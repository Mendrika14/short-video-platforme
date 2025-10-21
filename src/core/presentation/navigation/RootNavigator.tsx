import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import QuizScreen from "@/src/post/presentation/screens/QuizScreen";
import NotFoundScreen from "../screens/NotFoundScreen";
import QuizsScreen from "@/src/post/presentation/screens/QuizsScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const initialRouteName: keyof RootStackParamList = "Quizs";

  return (
    <Stack.Navigator initialRouteName={initialRouteName}>
      <Stack.Screen name="Quizs" component={QuizsScreen} />
      <Stack.Screen name="Quiz" component={QuizScreen} />
      <Stack.Screen name="NotFound" component={NotFoundScreen} />
    </Stack.Navigator>
  );
}
