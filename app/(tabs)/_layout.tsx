import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Tabs } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { BlurView } from 'expo-blur';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

/* ================= CUSTOM TAB BAR ================= */

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.tabBarContainer}>
      <BlurView intensity={45} tint="light" style={styles.floatingBar}>

        {/* HOME */}
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.navigate('index')}
        >
          <FontAwesome
            name="home"
            size={22}
            color={state.index === 0 ? '#333' : '#888'}
          />
        </TouchableOpacity>

        {/* CENTER MENU BUTTON */}
        <TouchableOpacity
          style={styles.centerBlob}
          activeOpacity={0.75}
          onPress={() => navigation.navigate('menu')}
        >
          <Image
            source={require('../../assets/images/star.png')}
            style={styles.blobImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* SETTINGS */}
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.navigate('settings')}
        >
          <FontAwesome
            name="cog"
            size={22}
            color={state.index === 2 ? '#333' : '#888'}
          />
        </TouchableOpacity>

      </BlurView>
    </View>
  );
}

/* ================= TABS LAYOUT ================= */

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },

  /* GLASS BAR */
  floatingBar: {
    flexDirection: 'row',
    width: '75%',
    height: 60,
    borderRadius: 35,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    overflow: 'hidden',

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
  },

  tabItem: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* CENTER EMBEDDED MENU BUTTON */
  centerBlob: {
    width: 70,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: 'rgba(0,0,0,0.28)',
    borderRadius: 30,

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },

  blobImage: {
    width: 30,
    height: 30,
  },
});
