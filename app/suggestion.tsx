import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function SuggestionScreen() {
  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>suggestion</Text>

        <View style={styles.headerIcon}>
          <Ionicons name="apps" size={22} color="#000" />
        </View>
      </View>

      {/* Quote Card */}
      <View style={styles.quoteCard}>
        <Text style={styles.quoteText}>
          "If I could make a suggestion,
          {"\n"}it would be{" "}
          <Text style={styles.highlight}>Spider-Man</Text>."
        </Text>

        <View style={styles.cornerIcon}>
          <Ionicons name="sparkles" size={18} color="#9BE15D" />
        </View>
      </View>

      {/* Suggestion Input Card */}
      <TouchableOpacity style={styles.suggestionCard} activeOpacity={0.85}>
        <Text style={styles.suggestionText}>
          drop your them suggestion !
        </Text>

        <Ionicons
          name="paper-plane-outline"
          size={22}
          color="#000"
          style={styles.sendIcon}
        />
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
  },

  title: {
    fontSize: 22,
    fontWeight: "500",
  },

  headerIcon: {
    backgroundColor: "#EEE",
    padding: 10,
    borderRadius: 14,
  },

  /* Quote Card */
  quoteCard: {
    height: 170,              // 🔹 change height
    backgroundColor: "#9E9E9E",
    borderRadius: 26,
    padding: 20,
    marginBottom: 40,

    // 🔹 move card
    transform: [{ translateY: 0 }, { translateX: 0 }],
  },

  quoteText: {
    fontSize: 18,
    color: "#2E2E2E",
    fontWeight: "500",
    lineHeight: 26,
  },

  highlight: {
    color: "#9BE15D",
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

  /* Suggestion Card */
  suggestionCard: {
    height: 150,
    backgroundColor: "#DDF4C4",
    borderRadius: 26,
    padding: 24,
    justifyContent: "space-between",

    // 🔹 move card
    transform: [{ translateY: 0 }, { translateX: 0 }],
  },

  suggestionText: {
    fontSize: 18,
    fontWeight: "500",
  },

  sendIcon: {
    alignSelf: "flex-end",
  },
});
