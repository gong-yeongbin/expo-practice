import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';

type Chip<K extends string> = { key: K; label: string };

type FilterChipsProps<K extends string> = {
  chips: readonly Chip<K>[];
  selected: K;
  onSelect: (key: K) => void;
};

export function FilterChips<K extends string>({ chips, selected, onSelect }: FilterChipsProps<K>) {
  const theme = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {chips.map((chip) => {
        const active = chip.key === selected;
        return (
          <Pressable
            key={chip.key}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(chip.key)}
            style={[
              styles.chip,
              active
                ? { backgroundColor: theme.primary, borderColor: theme.primary }
                : { borderColor: theme.border },
            ]}
          >
            <ThemedText type="small" style={active && { color: '#ffffff' }}>
              {chip.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + Spacing.half,
  },
});
