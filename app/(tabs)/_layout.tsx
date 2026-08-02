import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';
import { useAppTheme } from '@/hooks/use-app-theme';

const icons = {
  index: 'home-outline', movies: 'movie-open-outline', trivia: 'help-circle-outline',
  favorites: 'heart-outline', settings: 'cog-outline',
} as const;

export default function TabLayout() {
  const { colors } = useAppTheme();
  return (
    <Tabs screenOptions={({ route }) => ({
      headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.text,
      tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.tab,
      tabBarIcon: ({ color, size }) => (
        <MaterialCommunityIcons name={icons[route.name as keyof typeof icons]} size={size} color={color} />
      ),
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="movies" options={{ title: 'Movies' }} />
      <Tabs.Screen name="trivia" options={{ title: 'Trivia' }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favorites' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
