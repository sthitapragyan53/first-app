import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>menu</Text>

        <View style={styles.menuIcon}>
          <Ionicons name="apps" size={22} color="#000" />
        </View>
      </View>

      {/* Feature Card */}
      <View style={styles.featureCard}>
        <Text style={styles.featureText}>
          "New <Text style={styles.highlight}>interactive</Text>{"\n"}
          themes will be available{" "}
          <Text style={styles.highlight}>soon</Text>."
        </Text>

        <View style={styles.cornerIcon}>
          <Ionicons name="sparkles" size={18} color="#7ED957" />
        </View>
      </View>

      {/* ✅ Suggestion Button (FUNCTIONAL) */}
      <TouchableOpacity
        style={styles.suggestionBtn}
        onPress={() => router.push("/suggestion")}
      >
        <Text style={styles.suggestionText}>
          drop your theme suggestion
        </Text>
      </TouchableOpacity>

      {/* ✅ Pending Task (FUNCTIONAL) */}
      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => router.push("/tasks")}
      >
        <Text style={styles.menuText}>pending task!</Text>
        <Ionicons name="time-outline" size={20} color="#555" />
      </TouchableOpacity>

      {/* ✅ Daily Streak (FUNCTIONAL) */}
      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => router.push("/streak")}
      >
        <Text style={styles.menuText}>"View Streak"</Text>
        <Ionicons name="stats-chart" size={20} color="#555" />
      </TouchableOpacity>

    </View>
  );
}

/// styles ///////

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F4",
    padding: 24,
  },

  /* Header */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,

    // 🔹 move header
    transform: [{ translateY: 0 }, { translateX: 0 }],
  },

  title: {
    fontSize: 22,
    fontWeight: "500",
  },

  menuIcon: {
    backgroundColor: "#EEE",
    padding: 10,
    borderRadius: 14,
  },

  /* Feature Card */
  featureCard: {
    height: 170,
    backgroundColor: "#9E9E9E",
    borderRadius: 26,
    padding: 20,
    marginBottom: 24,

    // 🔹 move card freely
    transform: [{ translateY: 0 }, { translateX: 0 }],
  },

  featureText: {
    fontSize: 30,
    color: "#2E2E2E",
    fontWeight: "500",
  },

  highlight: {
    color: "#7ED957",
    fontWeight: "600",
  },

  cornerIcon: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: "#E7F7D4",
    padding: 8,
    borderRadius: 12,
  },

  /* Suggestion Button */
  suggestionBtn: {
    backgroundColor: "#C9F3A5",
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 24,
  },

  suggestionText: {
    fontSize: 16,
    fontWeight: "500",
  },

  /* Menu Items */
  menuItem: {
    backgroundColor: "#E0E0E0",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,

    // 🔹 move item
    transform: [{ translateY: 0 }, { translateX: 0 }],
  },

  menuText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
