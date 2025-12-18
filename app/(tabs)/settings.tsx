import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Switch,
} from 'react-native';

import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useFonts } from 'expo-font';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    OpenSans: require('../../assets/fonts/OpenSans-Regular.ttf'),
    OpenSansSemi: require('../../assets/fonts/OpenSans-SemiBold.ttf'),
    OpenSansBold: require('../../assets/fonts/OpenSans-Bold.ttf'),
  });

  // Wait until fonts load
  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>

      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require('../../assets/images/star.png')}
            style={styles.logo}
          />
          <Text style={styles.headerTitle}>settings</Text>
        </View>

        <TouchableOpacity onPress={() => router.back()}>
          <FontAwesome name="arrow-left" size={22} color="#333" />
        </TouchableOpacity>
      </View>

      {/* ================= THEME ================= */}
      <View style={styles.cardLarge}>
        <Text style={styles.cardLabel}>theme</Text>

        <View style={styles.themeRow}>
          <Text style={styles.cardText}>Dark</Text>

          <Switch
            value={!darkMode}
            onValueChange={() => setDarkMode(!darkMode)}
            trackColor={{ false: '#000', true: '#000' }}
            thumbColor="#fff"
          />

          <Text style={styles.cardText}>light</Text>
        </View>
      </View>

      {/* ================= CLEAR TASK ================= */}
      <TouchableOpacity style={styles.cardMedium}>
        <Text style={styles.cardText}>Clear all task</Text>
        <FontAwesome name="trash" size={30} color="#555" />
      </TouchableOpacity>

      {/* ================= ABOUT ================= */}
      <View style={styles.cardSmall}>
        <Text style={styles.cardLabel}>About me</Text>

        <View style={styles.iconRow}>
          <FontAwesome name="linkedin" size={32} color="#333" />
          <FontAwesome name="github" size={32} color="#333" />
        </View>
      </View>

    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 60,
    backgroundColor: '#cfd5df',
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logo: {
    width: 26,
    height: 26,
  },

  headerTitle: {
    fontSize: 26,
    fontFamily: 'OpenSansSemi',
    color: '#222',
  },

  /* CARDS */
  cardLarge: {
    height: 110,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 22,
    paddingHorizontal: 20,
    justifyContent: 'center',
    marginBottom: 22,
  },

  cardMedium: {
    height: 90,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 22,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  cardSmall: {
    height: 90,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 22,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },

  cardLabel: {
    position: 'absolute',
    top: 8,
    alignSelf: 'center',
    fontSize: 14,
    fontFamily: 'OpenSansSemi',
    color: '#eaeaea',
  },

  cardText: {
    fontSize: 18,
    fontFamily: 'OpenSans',
    color: '#eaeaea',
  },

  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },

  iconRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 28,
    marginTop: 10,
  },
});
