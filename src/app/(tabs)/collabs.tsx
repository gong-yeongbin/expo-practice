import { Link } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { CollabCard } from '@/components/collab-card';
import { FilterChips } from '@/components/filter-chips';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { MOCK_COLLABS } from '@/data/collabs';
import { useTheme } from '@/hooks/use-theme';
import { COLLAB_FILTERS, type CollabFilterKey, filterCollabs } from '@/lib/collab';

export default function CollabsScreen() {
  const theme = useTheme();
  const [filter, setFilter] = useState<CollabFilterKey>('all');
  const now = new Date();
  const collabs = filterCollabs(MOCK_COLLABS, filter, now);

  return (
    <FlatList
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
      data={collabs}
      keyExtractor={(item) => item.documentId}
      renderItem={({ item }) => (
        <Link href={{ pathname: '/collabs/[slug]', params: { slug: item.slug } }} asChild>
          <Pressable style={styles.item} accessibilityRole="link" accessibilityLabel={item.title}>
            <CollabCard collab={item} now={now} />
          </Pressable>
        </Link>
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <ThemedText style={styles.eyebrow} themeColor="textSecondary">
              FIND YOUR NEXT PARTNERSHIP
            </ThemedText>
            <ThemedText style={styles.title}>Explore collabs</ThemedText>
          </View>
          <FilterChips chips={COLLAB_FILTERS} selected={filter} onSelect={setFilter} />
        </View>
      }
      ListEmptyComponent={
        <ThemedText style={styles.empty} themeColor="textSecondary">
          No collabs here yet.
        </ThemedText>
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: Spacing.five,
  },
  header: {
    gap: Spacing.three,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.three,
  },
  titleBlock: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.one,
  },
  eyebrow: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: 700,
  },
  item: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.three,
  },
  empty: {
    textAlign: 'center',
    paddingVertical: Spacing.five,
  },
});
