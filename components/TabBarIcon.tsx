import Ionicons from '@expo/vector-icons/Ionicons';
import { type ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export function TabBarIcon({
  name,
  color,
}: {
  name: IoniconName;
  color: string;
}) {
  return <Ionicons size={24} name={name} color={color} />;
}
