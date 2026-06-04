import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

const ITEMS = [
  { id: '1', title: 'Expo Router Docs', url: 'https://expo.github.io/router' },
  { id: '2', title: 'React Native Docs', url: 'https://reactnative.dev' },
  { id: '3', title: 'Expo SDK Reference', url: 'https://docs.expo.dev' },
  { id: '4', title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org' },
  { id: '5', title: 'React Navigation', url: 'https://reactnavigation.org' },
];

export default function ExploreScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={[styles.header, { color: colors.subtext }]}>USEFUL LINKS</Text>
        }
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>{item.title}</Text>
            <Text style={[styles.rowUrl, { color: colors.tint }]}>{item.url}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 24, gap: 8 },
  header: { fontSize: 12, fontWeight: '600', letterSpacing: 1, marginBottom: 4 },
  row: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 2,
  },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowUrl: { fontSize: 13 },
});
