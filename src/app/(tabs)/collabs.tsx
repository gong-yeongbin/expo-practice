import { Link } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { CollabCard } from '@/features/collabs/components/collab-card';
import { FilterChips } from '@/shared/ui/filter-chips';
import { SectionHeader } from '@/shared/ui/section-header';
import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { useCollabs } from '@/features/collabs/queries';
import { QueryStatus } from '@/shared/ui/query-status';
import { COLLAB_FILTERS, type CollabFilterKey, filterCollabs } from '@/features/collabs/utils';

export default function CollabsScreen() {
  const theme = useTheme();
  const [filter, setFilter] = useState<CollabFilterKey>('all');
  const now = new Date();
  const query = useCollabs();
  const collabs = filterCollabs(query.data ?? [], filter, now);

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
            <SectionHeader eyebrow="Find your next partnership" title="Explore collabs" large />
          </View>
          <FilterChips chips={COLLAB_FILTERS} selected={filter} onSelect={setFilter} />
        </View>
      }
      ListEmptyComponent={
        <QueryStatus query={query}>
          {() => (
            <ThemedText style={styles.empty} themeColor="textSecondary">
              No collabs here yet.
            </ThemedText>
          )}
        </QueryStatus>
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
