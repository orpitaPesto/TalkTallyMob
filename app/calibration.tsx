import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

const GOLD = '#d4af37';

export default function CalibrationScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  const [scanning, setScanning] = useState(false);
  const [floor, setFloor] = useState(-48);
  const [gate, setGate] = useState(-45);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1200,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const handleCalibrate = () => {
    if (scanning) return;
    setScanning(true);
    setTimeout(() => {
      setFloor(-42);
      setGate(-45);
      setScanning(false);
    }, 2000);
  };

  const haloScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.35] });
  const haloOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.25, 0.55] });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <View style={[styles.wrapper, { backgroundColor: colors.card }]}> 
        <Text style={[styles.title, { color: colors.text }]}>Acoustic Room Calibration</Text>
        <Text style={[styles.subtitle, { color: colors.subtext }]}>Match the microphone to your room sound profile.</Text>

        <View style={styles.microphoneZone}>
          <Animated.View
            style={[
              styles.halo,
              {
                transform: [{ scale: haloScale }],
                opacity: haloOpacity,
                borderColor: GOLD,
              },
            ]}
          />
          <View style={[styles.micHub, { borderColor: GOLD }]}> 
            <Text style={styles.micIcon}>🎙️</Text>
          </View>
        </View>

        <View style={styles.metricsCard}>
          <Text style={[styles.metricLabel, { color: colors.subtext }]}>Ambient Floor</Text>
          <Text style={[styles.metricValue, { color: colors.text }]}>{floor} DB</Text>
          <Text style={[styles.metricLabel, { color: colors.subtext, marginTop: 16 }]}>Gate Threshold</Text>
          <Text style={[styles.metricValue, { color: colors.text }]}>{gate} DB</Text>
        </View>

        <TouchableOpacity
          onPress={handleCalibrate}
          style={[styles.primaryButton, { backgroundColor: GOLD }]}
        >
          <Text style={styles.primaryText}>{scanning ? 'Scanning...' : 'Calibrate Room'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.back()} style={styles.secondaryButton}>
          <Text style={[styles.secondaryText, { color: colors.text }]}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  wrapper: {
    flex: 1,
    margin: 20,
    borderRadius: 28,
    padding: 24,
    gap: 18,
    borderWidth: 1,
  },
  title: { fontSize: 26, fontWeight: '800' },
  subtitle: { fontSize: 15, lineHeight: 22 },
  microphoneZone: {
    alignSelf: 'center',
    marginVertical: 12,
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
  },
  micHub: {
    width: 140,
    height: 140,
    borderRadius: 90,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
  },
  micIcon: { fontSize: 48 },
  metricsCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    gap: 8,
  },
  metricLabel: { fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.8 },
  metricValue: { fontSize: 24, fontWeight: '700' },
  primaryButton: {
    marginTop: 12,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: { color: '#111827', fontWeight: '700', fontSize: 16 },
  secondaryButton: {
    marginTop: 8,
    alignItems: 'center',
    paddingVertical: 12,
  },
  secondaryText: { fontSize: 15, fontWeight: '600' },
});
