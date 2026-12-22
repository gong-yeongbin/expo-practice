import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { formatRelativeTime } from '@/features/feed/utils';
import type { UserPost } from '@/features/feed/types';

export function PostItem({ post, now }: { post: UserPost; now: Date }) {
  const theme = useTheme();
  const { username } = post.author;

  return (
    <View style={[styles.card, { borderColor: theme.border }]}>
      <View style={[styles.avatar, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="smallBold">{username[0].toUpperCase()}</ThemedText>
      </View>
      <View style={styles.content}>
        <ThemedText type="smallBold">{username}</ThemedText>
        <ThemedText style={styles.caption} themeColor="textSecondary">
          Community Post · {formatRelativeTime(post.createdAt, now)}
        </ThemedText>
        <ThemedText type="small">{post.body}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: Spacing.two,
    borderWidth: 1,
    borderRadius: 16,
    padding: Spacing.three,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: Spacing.one,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
});
