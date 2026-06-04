import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [notifications, setNotifications] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <View style={styles.content}>
        <SectionLabel label="PREFERENCES" color={colors.subtext} />

        <View style={[styles.group, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingRow
            label="Notifications"
            colors={colors}
            control={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.border, true: colors.tint }}
              />
            }
          />
          <Divider color={colors.border} />
          <SettingRow
            label="Share Analytics"
            colors={colors}
            control={
              <Switch
                value={analytics}
                onValueChange={setAnalytics}
                trackColor={{ false: colors.border, true: colors.tint }}
              />
            }
          />
        </View>

        <SectionLabel label="ACCOUNT" color={colors.subtext} />

        <View style={[styles.group, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TouchableOpacity style={styles.row}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Edit Profile</Text>
            <Text style={{ color: colors.subtext }}>›</Text>
          </TouchableOpacity>
          <Divider color={colors.border} />
          <TouchableOpacity style={styles.row}>
            <Text style={[styles.rowLabel, { color: '#ef4444' }]}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.version, { color: colors.subtext }]}>Version 1.0.0</Text>
      </View>
    </SafeAreaView>
  );
}

function SectionLabel({ label, color }: { label: string; color: string }) {
  return <Text style={[styles.sectionLabel, { color }]}>{label}</Text>;
}

function SettingRow({
  label,
  control,
  colors,
}: {
  label: string;
  control: React.ReactNode;
  colors: typeof Colors.light;
}) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
      {control}
    </View>
  );
}

function Divider({ color }: { color: string }) {
  return <View style={[styles.divider, { backgroundColor: color }]} />;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, gap: 8 },
  sectionLabel: { fontSize: 12, fontWeight: '600', letterSpacing: 1, marginTop: 8 },
  group: { borderRadius: 12, borderWidth: 1, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  rowLabel: { fontSize: 15 },
  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 16 },
  version: { textAlign: 'center', fontSize: 13, marginTop: 16 },
});
