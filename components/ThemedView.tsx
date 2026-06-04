import { View, ViewStyle } from 'react-native';
import { useThemeColor } from '@/hooks/useThemeColor';
import { type ColorSchemeName } from 'react-native';

export function ThemedView({
  children,
  style,
  card = false,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  card?: boolean;
}) {
  const backgroundColor = useThemeColor(card ? 'card' : 'background');

  return <View style={[{ backgroundColor }, style]}>{children}</View>;
}
