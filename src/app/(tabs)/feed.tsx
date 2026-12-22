import { FlatList, StyleSheet } from 'react-native';

import { FeedItem } from '@/features/feed/components/feed-item';
import { PostComposer } from '@/features/feed/components/post-composer';
import { PostItem } from '@/features/feed/components/post-item';
import { Spacing } from '@/shared/theme';
import { useActivities, useCreatePost, usePosts } from '@/features/feed/queries';
import { useMe } from '@/features/profile/queries';
import { QueryStatus } from '@/shared/ui/query-status';
import { useTheme } from '@/shared/hooks/use-theme';
import { feedEntryKey, mergeFeed } from '@/features/feed/utils';

export default function FeedScreen() {
  const theme = useTheme();
  const me = useMe();
  const activities = useActivities();
  const posts = usePosts();
  const createPost = useCreatePost();
  const now = new Date();
  const entries = mergeFeed(posts.data ?? [], activities.data ?? []);

  return (
    <FlatList
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      data={entries}
      keyExtractor={feedEntryKey}
      ListHeaderComponent={
        me.data ? (
          <PostComposer username={me.data.username} onPost={(body) => createPost.mutate(body)} />
        ) : undefined
      }
      ListEmptyComponent={<QueryStatus query={activities}>{() => null}</QueryStatus>}
      renderItem={({ item }) =>
        item.kind === 'post' ? (
          <PostItem post={item.post} now={now} />
        ) : (
          <FeedItem activity={item.activity} now={now} />
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.three,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
});
