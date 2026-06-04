import { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { sessions } from '@/data/sessions';

const GOLD = '#d4af37';

export default function PracticeSessionScreen() {
  const searchParams = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [elapsed, setElapsed] = useState(5);
  const [level, setLevel] = useState(0.15);
  const [activeStep, setActiveStep] = useState(1);
  const [isSimulating, setSimulating] = useState(false);
  const [status, setStatus] = useState('LISTENING');

  const sessionNumber = Number(searchParams.lesson ?? '1');
  const currentSession = useMemo(
    () => sessions.find((item) => item.sessionNumber === sessionNumber) ?? sessions[0],
    [sessionNumber],
  );
  const prompt = currentSession.prompts[0];

  const lessonTitle = `${currentSession.sessionNumber}. ${currentSession.title}`;

  useEffect(() => {
    const timer = setInterval(() => setElapsed((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isSimulating) {
      const random = Math.random() * 0.7 + 0.2;
      setLevel(random);
      const timeout = setTimeout(() => setSimulating(false), 600);
      return () => clearTimeout(timeout);
    }
  }, [isSimulating]);

  const meterWidths = [0.2, 0.4, 0.6, 0.8, 1].map((ratio) => ratio * 100);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <View style={[styles.page, { backgroundColor: colors.card }]}> 
        <View style={styles.headerRow}>
          <Text style={[styles.modeLabel, { color: GOLD }]}>TELEMETRY PRACTICE MODE</Text>
          <View style={styles.elapsedPill}>
            <Text style={styles.elapsedText}>{elapsed}s ELAPSED</Text>
          </View>
        </View>

        <Text style={[styles.primaryTitle, { color: colors.text }]}>{lessonTitle}</Text>
        <Text style={[styles.progressLabel, { color: colors.subtext }]}>{currentSession.focusSound}</Text>
        <View style={styles.progressRow}>
          <Text style={[styles.progressText, { color: colors.subtext }]}>CARD POINTER</Text>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFilled, { width: `${(activeStep / 5) * 100}%`, backgroundColor: GOLD }]} />
          </View>
          <Text style={[styles.progressSmall, { color: colors.subtext }]}>{activeStep} OF 5 TARGETS</Text>
        </View>

        <View style={[styles.card, { borderColor: GOLD, backgroundColor: '#111827' }]}> 
          <Text style={styles.emoji}>{currentSession.emoji}</Text>
          <Text style={styles.targetWord}>{prompt.phrase.toUpperCase()}</Text>
          <Text style={styles.phoneme}>PHONEME SCHEMA: {prompt.phoneme}</Text>
          <Text style={styles.definition}>{prompt.translationDesc}</Text>
        </View>

        <View style={[styles.pointerCard, { borderColor: colors.border, backgroundColor: colors.background }]}> 
          <Text style={[styles.pointerTitle, { color: colors.text }]}>PARENT ACTION POINTER</Text>
          <Text style={[styles.pointerBody, { color: colors.subtext }]}>{prompt.tip}</Text>
        </View>

        <View style={[styles.audioMeter, { borderColor: colors.border }]}> 
          <Text style={[styles.audioLabel, { color: colors.subtext }]}>AUDIO TELEMETRY</Text>
          <View style={styles.meterRow}>
            {meterWidths.map((width, index) => (
              <View key={index} style={[styles.meterBar, { width: `${width}%`, opacity: level > (index + 1) * 0.15 ? 1 : 0.3, backgroundColor: GOLD }]} />
            ))}
          </View>
          <Text style={[styles.audioMeta, { color: colors.subtext }]}>FLOOR: -42 DB  ·  GATE: -45 DB</Text>
        </View>

        <TouchableOpacity style={[styles.confirmButton, { backgroundColor: GOLD }]} onPress={() => router.push('../summary')}>
          <Text style={styles.confirmText}>✓ CONFIRM VOCAL OUTPUT</Text>
        </TouchableOpacity>

        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.secondaryButton, { borderColor: colors.border }]} onPress={() => setActiveStep((current) => Math.min(5, current + 1))}>
            <Text style={[styles.secondaryLabel, { color: colors.text }]}>UNRESPONSIVE / SKIP</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.secondaryButton, { borderColor: colors.border }]} onPress={() => setSimulating(true)}>
            <Text style={[styles.secondaryLabel, { color: colors.text }]}>SIMULATE AUDIO</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  page: {
    flex: 1,
    margin: 16,
    padding: 20,
    borderRadius: 28,
    borderWidth: 1,
    gap: 16,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modeLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1.2 },
  elapsedPill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#111827',
  },
  elapsedText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  primaryTitle: { fontSize: 24, fontWeight: '800', marginTop: 8 },
  progressLabel: { fontSize: 14, marginBottom: 4 },
  progressRow: { gap: 10 },
  progressText: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2 },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressBarFilled: { height: 8, borderRadius: 999 },
  progressSmall: { fontSize: 12, letterSpacing: 0.5 },
  card: { borderRadius: 24, padding: 24, alignItems: 'center', gap: 12 },
  emoji: { fontSize: 42 },
  targetWord: { fontSize: 42, color: '#fff', fontWeight: '900', letterSpacing: 1.4 },
  phoneme: { fontSize: 13, color: '#d4af37', fontWeight: '700' },
  definition: { fontSize: 15, color: '#e5e7eb', textAlign: 'center' },
  pointerCard: { borderWidth: 1, borderRadius: 20, padding: 16 },
  pointerTitle: { fontSize: 13, fontWeight: '700', letterSpacing: 1.2, marginBottom: 8 },
  pointerBody: { fontSize: 15, lineHeight: 22 },
  audioMeter: { borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 },
  audioLabel: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2 },
  meterRow: { flexDirection: 'row', gap: 6, alignItems: 'flex-end', height: 80 },
  meterBar: { height: 18, borderRadius: 12 },
  audioMeta: { fontSize: 12, letterSpacing: 0.5 },
  confirmButton: { borderRadius: 18, alignItems: 'center', paddingVertical: 16 },
  confirmText: { color: '#111827', fontWeight: '800', fontSize: 16 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryLabel: { fontSize: 13, fontWeight: '700' },
});
