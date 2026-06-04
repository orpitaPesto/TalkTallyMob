import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link } from 'expo-router';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

const GOLD = '#d4af37';

export default function ExploreScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const saved = await AsyncStorage.getItem('@talktally_logs');
        if (saved) {
          setLogs(JSON.parse(saved));
        } else {
          const initialLogs = [
            {
              id: '1',
              label: 'Session 1: PRIMARY SOUNDS (BILABIALS)',
              accuracy: 60,
              ratio: '3/5',
              timestamp: '07:53 PM',
              status: 'COMPLETED',
              words: ['BALL', 'BABY', 'PAPA'],
            },
            {
              id: '2',
              label: 'Session 2: NASALS',
              accuracy: 100,
              ratio: '5/5',
              timestamp: '08:16 PM',
              status: 'COMPLETED',
              words: ['MAMA', 'BABY', 'BALL'],
            },
          ];
          await AsyncStorage.setItem('@talktally_logs', JSON.stringify(initialLogs));
          setLogs(initialLogs);
        }
      } catch {
        setLogs([]);
      }
    };
    loadHistory();
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.list}>
        <View style={styles.topHeader}> 
          <View>
            <Text style={[styles.dbLabel, { color: colors.text }]}>HISTORIC PRACTICE DB</Text>
            <Text style={[styles.childLabel, { color: colors.subtext }]}>Darsh • 12-18M PORTFOLIO</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{logs.length} LOGS</Text>
          </View>
        </View>

        {logs.map((item) => (
          <View key={item.id} style={[styles.sessionCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
            <View style={styles.sessionHeader}>
              <Text style={[styles.sessionTitle, { color: colors.text }]}>{item.label}</Text>
              <Text style={[styles.statusBadge, { color: GOLD }]}>{item.status}</Text>
            </View>
            <View style={styles.scoreRow}>
              <Text style={[styles.accuracy, { color: GOLD }]}>{item.accuracy}% Acc</Text>
              <Text style={[styles.ratio, { color: colors.subtext }]}>{item.ratio} targets</Text>
            </View>
            <Text style={[styles.playLabel, { color: colors.subtext }]}>PLAY RECORDED VOCALS:</Text>
            <View style={styles.playRow}>
              {item.words.map((word: string) => (
                <TouchableOpacity key={word} style={[styles.playButton, { borderColor: GOLD }]}> 
                  <Text style={[styles.playText, { color: GOLD }]}>▶ {word}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.cardFooter}>
              <Text style={[styles.timestamp, { color: colors.subtext }]}>{item.timestamp}</Text>
            </View>
          </View>
        ))}

        <View style={styles.bottomRail}> 
          <View style={styles.statusChip}>
            <View style={[styles.statusDot, { backgroundColor: GOLD }]} />
            <Text style={styles.statusText}>READY (-45 DB)</Text>
          </View>
          <Link href="../onboarding" style={[styles.editLink, { borderColor: GOLD }]}>EDIT PROFILE</Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 24, gap: 16 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
  dbLabel: { fontSize: 16, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2 },
  childLabel: { fontSize: 13, marginTop: 4 },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: GOLD,
  },
  badgeText: { color: GOLD, fontSize: 12, fontWeight: '700' },
  sessionCard: { borderRadius: 24, borderWidth: 1, padding: 18, gap: 14 },
  sessionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sessionTitle: { fontSize: 15, fontWeight: '700' },
  statusBadge: { fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between' },
  accuracy: { fontSize: 24, fontWeight: '800' },
  ratio: { fontSize: 13, alignSelf: 'flex-end' },
  playLabel: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.1 },
  playRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  playButton: {
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  playText: { fontSize: 13, fontWeight: '700' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  timestamp: { fontSize: 12 },
  bottomRail: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  statusChip: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 18, backgroundColor: '#111827' },
  statusDot: { width: 12, height: 12, borderRadius: 6 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  editLink: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    fontWeight: '700',
  },
});
