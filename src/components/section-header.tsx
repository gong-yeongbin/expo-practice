import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

// "FIND YOUR NEXT PARTNERSHIP / Explore collabs" 처럼 작은 윗줄과 큰 제목으로 된 머리말
export function SectionHeader({
  eyebrow,
  title,
  large = false,
}: {
  eyebrow: string;
  title: string;
  large?: boolean;
}) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.eyebrow} themeColor="textSecondary">
        {eyebrow.toUpperCase()}
      </ThemedText>
      <ThemedText style={large ? styles.titleLarge : styles.title}>{title}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
  eyebrow: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 700,
  },
  titleLarge: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: 700,
  },
});
