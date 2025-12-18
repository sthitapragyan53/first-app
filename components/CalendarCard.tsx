import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
} from "react-native";
import { useEffect, useRef, useState } from "react";
import { getWeekDates, formatMonth } from "@/utils/calendar";

export default function CalendarCard() {
  const [weekOffset, setWeekOffset] = useState(0);

  const baseDate = new Date();
  baseDate.setDate(baseDate.getDate() + weekOffset * 7);

  const weekDates = getWeekDates(baseDate);
  const today = new Date();

  /* ───────────────── Animations ───────────────── */

  // Card entrance
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(120)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  // Pulse for today
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 80,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulse animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  /* ───────────────── Swipe logic ───────────────── */

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 20,
      onPanResponderRelease: (_, g) => {
        if (g.dx < -50) {
          // swipe left → next week
          setWeekOffset(prev => prev + 1);
        } else if (g.dx > 50) {
          // swipe right → previous week
          setWeekOffset(prev => prev - 1);
        }
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.card,
        {
          opacity,
          transform: [
            { translateY },
            { scale },
          ],
        },
      ]}
    >

      {/* Header */}
      <Text style={styles.weekly}>Weekly</Text>

      <View style={styles.row}>
        <Text style={styles.month}>{formatMonth(baseDate)}</Text>
        <Text style={styles.date}>{baseDate.getDate()}</Text>
      </View>

      {/* Week Days */}
      <View style={styles.daysRow}>
        {weekDates.map((date, index) => {
          const isToday =
            date.toDateString() === today.toDateString();

          return (
            <View key={index} style={styles.dayContainer}>
              <Text style={styles.dayLabel}>
                {date.toLocaleString("default", {
                  weekday: "short",
                })}
              </Text>

              {isToday ? (
                <Animated.Text
                  style={[
                    styles.dayNumber,
                    styles.activeDay,
                    { transform: [{ scale: pulse }] },
                  ]}
                >
                  {date.getDate()}
                </Animated.Text>
              ) : (
                <Text style={styles.dayNumber}>
                  {date.getDate()}
                </Text>
              )}
            </View>
          );
        })}
      </View>

    </Animated.View>
  );
}
/// styles ///////


const styles = StyleSheet.create({
  card: {
    height: 230,
    backgroundColor: "#abababff",
    borderRadius: 24,
    padding: 20,
  },

  weekly: {
    backgroundColor: "#FFF",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },

  month: {
    fontSize: 28,
    color: "#FFF",
    fontWeight: "300",
  },

  date: {
    fontSize: 36,
    color: "#FFF",
    fontWeight: "500",
  },

  daysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  dayContainer: {
    alignItems: "center",
  },

  dayLabel: {
    color: "#EEE",
    fontSize: 12,
    marginBottom: 6,
  },

  dayNumber: {
    color: "#FFF",
    fontSize: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },

  activeDay: {
    backgroundColor: "#c3fa93ff",
    color: "#000",
    fontWeight: "600",
  },
});

