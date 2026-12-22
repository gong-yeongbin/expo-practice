import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@/shared/hooks/use-theme';
import { Spacing } from '@/shared/theme';
import { ThemedText } from '@/shared/ui/themed-text';

type QueryStatusProps<T> = {
  query: UseQueryResult<T>;
  children: (data: T) => ReactNode;
};

// 쿼리가 로딩 중이면 스피너, 실패하면 다시 시도 버튼, 성공하면 children 을 그린다.
export function QueryStatus<T>({ query, children }: QueryStatusProps<T>) {
  const theme = useTheme();

  if (query.isPending) {
    return (
      <View style={styles.center}>
        <ActivityIndicator accessibilityLabel="Loading" color={theme.textSecondary} />
      </View>
    );
  }

  if (query.isError) {
    return (
      <View style={styles.center}>
        <ThemedText type="small" themeColor="textSecondary">
          Something went wrong.
        </ThemedText>
        <Pressable accessibilityRole="button" onPress={() => query.refetch()} hitSlop={8}>
          <ThemedText type="smallBold" style={{ color: theme.primary }}>
            Try again
          </ThemedText>
        </Pressable>
      </View>
    );
  }

  return children(query.data);
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.five,
  },
});
