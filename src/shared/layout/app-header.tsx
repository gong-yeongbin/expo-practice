import { SymbolView } from 'expo-symbols';
import { StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';

export function AppHeader() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <View
      style={[
        styles.header,
        {
          paddingTop: insets.top + Spacing.two,
          backgroundColor: theme.background,
          borderBottomColor: theme.border,
        },
      ]}
    >
      <ThemedText style={styles.logo}>exprivé</ThemedText>
      <View style={[styles.search, { borderColor: theme.border }]}>
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
          size={16}
          tintColor={theme.textSecondary}
        />
        <TextInput
          placeholder="Search..."
          placeholderTextColor={theme.textSecondary}
          style={[styles.searchInput, { color: theme.text }]}
        />
      </View>
      <SymbolView
        name={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
        size={22}
        tintColor={theme.text}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  logo: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 800,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    height: 36,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderRadius: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
});
