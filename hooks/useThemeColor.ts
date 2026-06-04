import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export function useThemeColor(
  colorName: keyof typeof Colors.light
): string {
  const theme = useColorScheme() ?? 'light';
  return Colors[theme][colorName];
}
