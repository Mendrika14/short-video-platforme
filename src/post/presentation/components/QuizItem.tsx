import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import QuizEntity from "src/post/domain/entities/QuizEntity";

interface QuizItemProps {
  quiz: QuizEntity;
}

const QuizItem = ({ quiz }: QuizItemProps) => {
  const { title, body } = quiz;
  const navigation = useNavigation();
  const onPress = () => {
    navigation.navigate("Post", { id: quiz.id });
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default QuizItem;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  body: {
    fontSize: 14,
  },
});
