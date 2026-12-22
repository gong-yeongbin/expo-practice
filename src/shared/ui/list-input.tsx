import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';

type ListInputProps = {
  label: string;
  placeholder: string;
  items: string[];
  onChange: (items: string[]) => void;
};

// 한 줄씩 입력해 목록에 더하고, 항목 옆 × 로 지우는 입력
export function ListInput({ label, placeholder, items, onChange }: ListInputProps) {
  const theme = useTheme();
  const [text, setText] = useState('');
  const value = text.trim();
  const canAdd = value !== '' && !items.includes(value);

  const add = () => {
    if (!canAdd) return;
    onChange([...items, value]);
    setText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={add}
          placeholder={placeholder}
          placeholderTextColor={theme.textSecondary}
          accessibilityLabel={label}
          autoCapitalize="none"
          style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add ${label}`}
          disabled={!canAdd}
          onPress={add}
          style={[
            styles.addButton,
            { backgroundColor: canAdd ? theme.primary : theme.backgroundSelected },
          ]}
        >
          <ThemedText type="smallBold" style={{ color: canAdd ? '#ffffff' : theme.textSecondary }}>
            Add
          </ThemedText>
        </Pressable>
      </View>
      {items.map((item) => (
        <View key={item} style={[styles.item, { borderColor: theme.border }]}>
          <ThemedText type="small" style={styles.itemText} numberOfLines={1}>
            {item}
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Remove ${item}`}
            onPress={() => onChange(items.filter((i) => i !== item))}
            hitSlop={8}
          >
            <ThemedText type="smallBold" themeColor="textSecondary">
              ×
            </ThemedText>
          </Pressable>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  inputRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.two,
    fontSize: 15,
  },
  addButton: {
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: Spacing.three,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  itemText: {
    flex: 1,
  },
});
