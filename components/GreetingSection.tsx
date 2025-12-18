import { View, Text, StyleSheet } from "react-native";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";

export default function GreetingSection() {
  return (
    <View style={styles.container}>

      {/* 🌈 Gradient Text */}
      <MaskedView
        maskElement={
          <Text style={styles.hello}>Hi sthita,</Text>
        }
      >
        <LinearGradient
          colors={["#7ED957", "#4CAF50", "#2E7D32"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          {/* Invisible text to size gradient */}
          <Text style={[styles.hello, { opacity: 0 }]}>
            Hi sthita,
          </Text>
        </LinearGradient>
      </MaskedView>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        what would you like to plan today?
      </Text>

    </View>
  );
}


/// styles ///////

const styles = StyleSheet.create({
  container: {
    marginTop: 30,

    // 🔹 Move text block
    transform: [{ translateY: 90 }, { translateX: 0 }],
  },

  hello: {
    fontSize: 50,
    fontWeight: "500",
  },

  subtitle: {
    fontSize: 50,
    fontWeight: "600",
    color: "#000",
    marginTop: 6,
  },
});
