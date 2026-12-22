import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';

type ToggleChipsProps = {
  options: { key: string; label: string }[];
  selected: string[];
  onChange: (selected: string[]) => void;
};

// 여러 개를 고를 수 있는 칩. 누를 때마다 선택·해제가 바뀐다.
export function ToggleChips({ options, selected, onChange }: ToggleChipsProps) {
  const theme = useTheme();

  const toggle = (key: string) =>
    onChange(selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key]);

  return (
    <View style={styles.container}>
      {options.map((option) => {
        const active = selected.includes(option.key);
        return (
          <Pressable
            key={option.key}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: active }}
            accessibilityLabel={option.label}
            onPress={() => toggle(option.key)}
            style={[
              styles.chip,
              active
                ? { backgroundColor: theme.primary, borderColor: theme.primary }
                : { borderColor: theme.border },
            ]}
          >
            <ThemedText type="small" style={active && { color: '#ffffff' }}>
              {option.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + Spacing.half,
  },
});
