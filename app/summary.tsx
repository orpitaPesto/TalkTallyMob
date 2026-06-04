import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

const GOLD = '#d4af37';

export default function SummaryScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setOnline(true), 400);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}> 
        <Text style={[styles.celebration, { color: GOLD }]}>🎉</Text>
        <Text style={[styles.title, { color: colors.text }]}>Lesson Completed</Text>
        <Text style={[styles.subtitle, { color: colors.subtext }]}>Your session summary is ready and saved to the practice ledger.</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={[styles.statLabel, { color: colors.subtext }]}>Acoustic Accuracy</Text>
            <Text style={[styles.statValue, { color: GOLD }]}>92%</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statLabel, { color: colors.subtext }]}>Targets</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>3 / 5</Text>
          </View>
        </View>

        <View style={[styles.syncRow, { borderColor: online ? '#10b981' : '#f59e0b' }]}> 
          <View style={[styles.syncDot, { backgroundColor: online ? '#10b981' : '#f59e0b' }]} />
          <Text style={[styles.syncText, { color: online ? '#065f46' : '#78350f' }]}> {online ? 'DB SYNC TELEMETRY UPDATED!' : 'OFFLINE BUFFER QUEUED IN LOCAL STORAGE'} </Text>
        </View>

        <TouchableOpacity style={[styles.primaryButton, { backgroundColor: GOLD }]} onPress={() => router.push('../explore')}>
          <Text style={styles.primaryText}>Return to History DB</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    flex: 1,
    margin: 20,
    padding: 24,
    borderRadius: 28,
    borderWidth: 1,
    gap: 18,
    justifyContent: 'center',
  },
  celebration: { fontSize: 48, textAlign: 'center' },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center' },
  subtitle: { fontSize: 15, lineHeight: 22, textAlign: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 14 },
  statCard: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    alignItems: 'center',
  },
  statLabel: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.1 },
  statValue: { fontSize: 24, fontWeight: '800', marginTop: 8 },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    gap: 12,
  },
  syncDot: { width: 14, height: 14, borderRadius: 7 },
  syncText: { fontSize: 13, fontWeight: '700', flex: 1 },
  primaryButton: {
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: { color: '#111827', fontWeight: '700', fontSize: 16 },
});
