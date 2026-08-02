import { useColorScheme } from 'react-native';
import { colors } from '@/constants/theme';

export function useAppTheme() {
  const scheme = useColorScheme() ?? 'light';
  return { scheme, colors: colors[scheme] };
}
