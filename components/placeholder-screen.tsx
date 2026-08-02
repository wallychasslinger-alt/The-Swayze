import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/hooks/use-app-theme';

type Props = { title: string; description: string };

export function PlaceholderScreen({ title, description }: Props) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>THE SWAYZE</Text>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.description, { color: colors.muted }]}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  card: { borderWidth: 1, borderRadius: 24, padding: 28, gap: 12 },
  eyebrow: { fontSize: 12, fontWeight: '800', letterSpacing: 2 },
  title: { fontSize: 34, fontWeight: '700' },
  description: { fontSize: 17, lineHeight: 25 },
});
