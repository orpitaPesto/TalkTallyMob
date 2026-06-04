import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

const COHORTS = ['12-18m', '18-24m', '24-30m', '30-36m'];

export default function OnboardingScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  const [name, setName] = useState('Darsh');
  const [cohort, setCohort] = useState(COHORTS[0]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedName = await AsyncStorage.getItem('@talktally_name');
        const savedCohort = await AsyncStorage.getItem('@talktally_cohort');
        if (savedName) setName(savedName);
        if (savedCohort && COHORTS.includes(savedCohort)) setCohort(savedCohort);
      } catch {
        // ignore
      }
    };
    loadProfile();
  }, []);

  const initialize = async () => {
    if (!name.trim()) {
      Alert.alert('Please enter the toddler first name.');
      return;
    }

    setSaving(true);
    try {
      await AsyncStorage.setItem('@talktally_name', name.trim());
      await AsyncStorage.setItem('@talktally_cohort', cohort);
      await AsyncStorage.setItem('@talktally_profile_key', `anon_${Math.random().toString(36).slice(2, 10)}`);
      router.push({ pathname: '/' });
    } catch (error) {
      Alert.alert('Unable to initialize workspace. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <View style={styles.wrapper}>
        <View style={[styles.brandCard, { borderColor: '#d4af37' }]}> 
          <Text style={styles.brandIcon}>★</Text>
          <Text style={[styles.brandTitle, { color: colors.text }]}>TalkTally Mobile</Text>
          <Text style={[styles.brandSubtitle, { color: colors.subtext }]}>Caregiver Speech Companion</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}> 
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Toddler Demographic Onboarding</Text>
          <Text style={[styles.fieldLabel, { color: colors.subtext }]}>Toddler First Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Darsh"
            placeholderTextColor={colors.border}
            style={[styles.input, { borderColor: '#d4af37', color: colors.text }]}
          />

          <Text style={[styles.fieldLabel, { color: colors.subtext }]}>Age Cohort</Text>
          <View style={styles.cohortRow}>
            {COHORTS.map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setCohort(item)}
                style={[
                  styles.cohortButton,
                  {
                    backgroundColor: cohort === item ? '#d4af37' : colors.background,
                    borderColor: cohort === item ? '#b8860b' : colors.border,
                  },
                ]}
              >
                <Text style={[styles.cohortText, { color: cohort === item ? '#111827' : colors.text }]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            onPress={initialize}
            style={[styles.primaryButton, { backgroundColor: '#d4af37' }]}>
            <Text style={styles.primaryText}>{saving ? 'Initializing...' : 'Initialize Workspace'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  wrapper: { flex: 1, padding: 24, justifyContent: 'center', gap: 20 },
  brandCard: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 18,
    gap: 8,
    backgroundColor: '#faf5e4',
  },
  brandIcon: { fontSize: 32, color: '#d4af37' },
  brandTitle: { fontSize: 28, fontWeight: '800', letterSpacing: 0.5 },
  brandSubtitle: { fontSize: 14, textTransform: 'uppercase', letterSpacing: 1.5 },
  card: { borderRadius: 24, borderWidth: 1, padding: 20, gap: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700' },
  fieldLabel: { fontSize: 14, fontWeight: '600' },
  input: {
    borderWidth: 2,
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    marginTop: 8,
  },
  cohortRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cohortButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  cohortText: { fontSize: 13, fontWeight: '600' },
  primaryButton: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: { color: '#111827', fontWeight: '700', fontSize: 16 },
});
