import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function AddTaskButton() {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => router.push("/tasks")}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>+ Add Task</Text>
    </TouchableOpacity>
  );
}

/// styles ///////

const styles = StyleSheet.create({
  button: {
    marginTop: 24,
    height: 52,               // 🔹 button height
    borderRadius: 16,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",

    // 🔹 Move button anywhere
    transform: [{ translateY: 140 }, { translateX: 0 }],
  },

  text: {
    color: "#FFF",
    fontSize: 16,
  },
});
