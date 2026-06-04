import { Text, TextStyle, StyleSheet } from 'react-native';
import { useThemeColor } from '@/hooks/useThemeColor';

type Variant = 'default' | 'title' | 'subtitle' | 'caption';

const variantStyles: Record<Variant, TextStyle> = {
  default: { fontSize: 15, lineHeight: 22 },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5, lineHeight: 34 },
  subtitle: { fontSize: 18, fontWeight: '600', lineHeight: 24 },
  caption: { fontSize: 12, lineHeight: 16 },
};

export function ThemedText({
  children,
  variant = 'default',
  style,
  muted = false,
}: {
  children: React.ReactNode;
  variant?: Variant;
  style?: TextStyle;
  muted?: boolean;
}) {
  const textColor = useThemeColor(muted ? 'subtext' : 'text');

  return (
    <Text style={[variantStyles[variant], { color: textColor }, style]}>
      {children}
    </Text>
  );
}
