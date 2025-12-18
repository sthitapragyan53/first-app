import { Stack } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet } from 'react-native';

export default function RootLayout() {
  return (
    <LinearGradient
      // Adjust these colors to match your screenshot
      colors={['#ffffff', '#818ca0ff', '#515a5fff']} 
      style={styles.container}
    >
      {/* We set the Stack background to transparent so the 
        LinearGradient behind it is visible. 
      */}
      <Stack screenOptions={{ contentStyle: { backgroundColor: 'transparent' } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});