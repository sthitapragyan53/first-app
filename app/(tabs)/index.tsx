import { View, StyleSheet } from "react-native";
import CalendarCard from "@/components/CalendarCard";
import GreetingSection from "@/components/GreetingSection";
import AddTaskButton from "@/components/AddTaskButton";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <CalendarCard />
      <GreetingSection />
      <AddTaskButton />
    </View>
  );
}
/// styles ///////
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#F6F7F4",
  },
});
