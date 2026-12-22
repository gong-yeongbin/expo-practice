import { useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { FeedItem } from '@/components/feed-item';
import { PostComposer } from '@/components/post-composer';
import { PostItem } from '@/components/post-item';
import { Spacing } from '@/constants/theme';
import { MOCK_FEED } from '@/data/feed';
import { MOCK_ME } from '@/data/me';
import { useTheme } from '@/hooks/use-theme';
import { feedEntryKey, mergeFeed } from '@/lib/feed';
import type { UserPost } from '@/types/feed';

export default function FeedScreen() {
  const theme = useTheme();
  // 쓴 글은 서버 없이 화면 상태에만 둔다.
  const [posts, setPosts] = useState<UserPost[]>([]);
  const now = new Date();
  const entries = mergeFeed(posts, MOCK_FEED);

  const addPost = (body: string) => {
    const createdAt = new Date();
    setPosts((current) => [
      {
        id: String(createdAt.getTime()),
        author: { username: MOCK_ME.username },
        body,
        createdAt: createdAt.toISOString(),
      },
      ...current,
    ]);
  };

  return (
    <FlatList
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      data={entries}
      keyExtractor={feedEntryKey}
      ListHeaderComponent={<PostComposer username={MOCK_ME.username} onPost={addPost} />}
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
