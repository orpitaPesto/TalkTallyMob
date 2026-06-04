import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link } from 'expo-router';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { sessions } from '@/data/sessions';

const GOLD = '#d4af37';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [profile, setProfile] = useState({ name: 'Darsh', cohort: '12-18M' });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const name = await AsyncStorage.getItem('@talktally_name');
        const cohort = await AsyncStorage.getItem('@talktally_cohort');
        setProfile({
          name: name ?? 'Darsh',
          cohort: cohort ? cohort.toUpperCase() : '12-18M',
        });
      } catch {
        // ignore
      }
    };
    loadProfile();
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.headerCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
          <View style={[styles.avatar, { borderColor: GOLD }]}> 
            <Text style={styles.avatarLabel}>DA</Text>
          </View>
          <View style={styles.profileText}>
            <Text style={[styles.profileName, { color: colors.text }]}>{profile.name}</Text>
            <Text style={[styles.profileCohort, { color: colors.subtext }]}>{profile.cohort} PORTFOLIO</Text>
          </View>
          <Link href="../calibration" style={[styles.linkButton, { borderColor: GOLD }]}>Calibrate</Link>
        </View>

        <View style={[styles.recommendation, { backgroundColor: '#fef7dc' }]}> 
          <Text style={[styles.recommendTitle, { color: '#b45309' }]}>Smart Recommended Lesson</Text>
          <Text style={[styles.recommendFocus, { color: '#7c2d12' }]}>{sessions[0].title}</Text>
          <Text style={[styles.recommendCopy, { color: '#92400e' }]}>{sessions[0].description}</Text>
          <Link href={`../session?lesson=${sessions[0].sessionNumber}`} style={[styles.recommendAction, { backgroundColor: GOLD }]}>Launch Practice</Link>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Practice Syllabus</Text>
        <View style={styles.grid}> 
          {sessions.map((lesson) => (
            <Link key={lesson.sessionNumber} href={`../session?lesson=${lesson.sessionNumber}`} style={[styles.lessonCard, { borderColor: colors.border, backgroundColor: colors.card }]}> 
              <Text style={[styles.lessonNumber, { color: GOLD }]}>Session {lesson.sessionNumber}</Text>
              <Text style={[styles.lessonTitle, { color: colors.text }]}>{lesson.title}</Text>
              <Text style={[styles.lessonFocus, { color: colors.subtext }]}>{lesson.focusSound}</Text>
              <Text style={[styles.lessonCounter, { color: colors.subtext }]}>{lesson.prompts.length} word targets</Text>
            </Link>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, gap: 20 },
  headerCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8edd2',
  },
  avatarLabel: { fontSize: 18, fontWeight: '800', color: '#7c2d12' },
  profileText: { flex: 1, gap: 4 },
  profileName: { fontSize: 18, fontWeight: '800' },
  profileCohort: { fontSize: 13, letterSpacing: 0.5, textTransform: 'uppercase' },
  linkButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    fontWeight: '700',
    color: '#111827',
  },
  recommendation: {
    borderRadius: 24,
    padding: 22,
    gap: 12,
  },
  recommendTitle: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: '800' },
  recommendFocus: { fontSize: 22, fontWeight: '900' },
  recommendCopy: { fontSize: 14, lineHeight: 20 },
  recommendAction: {
    marginTop: 10,
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 16,
    fontWeight: '700',
    color: '#111827',
  },
  sectionTitle: { fontSize: 20, fontWeight: '800' },
  grid: { gap: 14 },
  lessonCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
  },
  lessonNumber: { fontSize: 12, textTransform: 'uppercase', fontWeight: '800', letterSpacing: 1.2 },
  lessonTitle: { fontSize: 17, fontWeight: '800', marginTop: 8 },
  lessonFocus: { fontSize: 13, marginTop: 6 },
  lessonCounter: { fontSize: 12, marginTop: 10, color: '#6b7280' },
});
