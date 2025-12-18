import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { getTasks } from "@/utils/taskStorage";

export default function StreakScreen() {
  const router = useRouter();
  const [completedCount, setCompletedCount] = useState(0);

  // animated bars
  const bars = useRef(
    Array(7).fill(0).map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const tasks = await getTasks();
    const completed = tasks.filter(t => t.completed).length;
    setCompletedCount(completed);

    animateBars();
  };

  const animateBars = () => {
    const heights = [40, 60, 80, 120, 70, 50, 65];

    const animations = bars.map((bar, i) =>
      Animated.timing(bar, {
        toValue: heights[i],
        duration: 800,
        useNativeDriver: false,
      })
    );

    Animated.stagger(120, animations).start();
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Streak</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} />
        </TouchableOpacity>
      </View>

      {/* Streak Card */}
      <View style={styles.card}>

        {/* Star PNG */}
        <Image
          source={require("../assets/images/star.png")}
          style={styles.star}
        />

        {completedCount > 0 ? (
          <View style={styles.graph}>
            <View style={styles.avgLine} />
            <Text style={styles.avgText}>1 Week Avg</Text>

            <View style={styles.barRow}>
              {bars.map((bar, i) => (
                <Animated.View
                  key={i}
                  style={[
                    styles.bar,
                    {
                      height: bar,
                      backgroundColor:
                        i === 3 ? "#7ED957" : "#CFE8C4",
                    },
                  ]}
                />
              ))}
            </View>
          </View>
        ) : (
          <Text style={styles.noData}>
            Complete a task to start your streak ✨
          </Text>
        )}
      </View>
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "600",
  },

  card: {
    height: 360,
    backgroundColor: "#EAF6EA",
    borderRadius: 28,
    padding: 20,
  },

  star: {
    position: "absolute",
    top: -14,
    right: -14,
    width: 40,
    height: 40,
  },

  graph: {
    flex: 1,
    justifyContent: "center",
  },

  avgLine: {
    position: "absolute",
    top: "50%",
    width: "100%",
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: "#7ED957",
  },

  avgText: {
    position: "absolute",
    top: "46%",
    left: 0,
    fontSize: 10,
    color: "#555",
  },

  barRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 160,
  },

  bar: {
    width: 18,
    borderRadius: 10,
  },

  noData: {
    textAlign: "center",
    marginTop: 120,
    color: "#777",
  },
});
