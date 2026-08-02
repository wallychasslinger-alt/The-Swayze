import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PlaceholderScreen } from '@/components/placeholder-screen';
import { useAppTheme } from '@/hooks/use-app-theme';

export default function HomeScreen() {
  const { colors } = useAppTheme();
  return (
    <View style={styles.container}>
      <PlaceholderScreen title="Home" description="A placeholder for featured Patrick Swayze content." />
      <Link href="/ask" asChild>
        <Pressable style={[styles.button, { backgroundColor: colors.primary }]}>
          <Text style={[styles.buttonText, { color: colors.background }]}>Ask The Swayze</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  button: { position: 'absolute', alignSelf: 'center', bottom: 32, borderRadius: 99, paddingHorizontal: 24, paddingVertical: 14 },
  buttonText: { fontSize: 16, fontWeight: '700' },
});
