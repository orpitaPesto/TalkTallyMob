import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.text }]}>Welcome 👋</Text>
          <Text style={[styles.subtitle, { color: colors.subtext }]}>
            Your Expo Go boilerplate is ready. Start building something great.
          </Text>
        </View>

        <View style={styles.cards}>
          <Card
            emoji="📁"
            title="File-based routing"
            description="Routes are defined by files inside the /app directory using Expo Router."
            color={colors}
          />
          <Card
            emoji="🌓"
            title="Dark mode ready"
            description="The app adapts automatically to the user's system color scheme."
            color={colors}
          />
          <Card
            emoji="🧩"
            title="Typed & linted"
            description="TypeScript and ESLint are pre-configured and ready to go."
            color={colors}
          />
        </View>

        <TouchableOpacity style={[styles.button, { backgroundColor: colors.tint }]}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function Card({
  emoji,
  title,
  description,
  color,
}: {
  emoji: string;
  title: string;
  description: string;
  color: typeof Colors.light;
}) {
  return (
    <View style={[styles.card, { backgroundColor: color.card, borderColor: color.border }]}>
      <Text style={styles.cardEmoji}>{emoji}</Text>
      <Text style={[styles.cardTitle, { color: color.text }]}>{title}</Text>
      <Text style={[styles.cardDesc, { color: color.subtext }]}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, gap: 24 },
  hero: { gap: 8, paddingTop: 8 },
  title: { fontSize: 32, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { fontSize: 16, lineHeight: 24 },
  cards: { gap: 12 },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  cardEmoji: { fontSize: 24, marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardDesc: { fontSize: 14, lineHeight: 20 },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
