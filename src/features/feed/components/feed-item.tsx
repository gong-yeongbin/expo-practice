import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { findCollab } from '@/features/collabs/mock-data';
import { useTheme } from '@/shared/hooks/use-theme';
import { describeActivity, formatRelativeTime } from '@/features/feed/utils';
import type { ActivityFeed } from '@/features/feed/types';

export function FeedItem({ activity, now }: { activity: ActivityFeed; now: Date }) {
  const theme = useTheme();
  const view = describeActivity(activity);
  // 협업 관련 활동이면 해당 협업을 작은 카드로 붙인다.
  const collab = view.href ? findCollab(activity.sourceUrlSlug) : undefined;

  return (
    <View style={[styles.card, { borderColor: theme.border }]}>
      <View style={[styles.avatar, { backgroundColor: theme.text }]}>
        <ThemedText style={[styles.avatarText, { color: theme.background }]}>é</ThemedText>
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <ThemedText type="smallBold">Exprivé</ThemedText>
          <View style={[styles.badge, { backgroundColor: theme.backgroundElement }]}>
            <ThemedText style={[styles.badgeText, { color: theme.primary }]}>
              {view.badge.toUpperCase()}
            </ThemedText>
          </View>
        </View>
        <ThemedText style={styles.caption} themeColor="textSecondary">
          {view.group} · {formatRelativeTime(activity.createdAt, now)}
        </ThemedText>
        <ThemedText type="small">{view.text}</ThemedText>

        {collab && view.href && (
          <Link href={view.href} asChild>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={collab.title}
              // Link asChild 의 자식에는 스타일 배열을 넘길 수 없다.
              style={StyleSheet.flatten([styles.attachment, { borderColor: theme.border }])}
            >
              {collab.images[0] && <Image source={collab.images[0].url} style={styles.thumbnail} />}
              <View style={styles.attachmentText}>
                <ThemedText type="smallBold" numberOfLines={2}>
                  {collab.title}
                </ThemedText>
                <ThemedText style={styles.caption} themeColor="textSecondary">
                  {collab.collaboration_category.name}
                </ThemedText>
                <ThemedText type="smallBold" style={{ color: theme.primary }}>
                  View Collab →
                </ThemedText>
              </View>
            </Pressable>
          </Link>
        )}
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
  avatarText: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: 800,
  },
  content: {
    flex: 1,
    gap: Spacing.one,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  badge: {
    borderRadius: 8,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
  },
  badgeText: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: 700,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
  attachment: {
    flexDirection: 'row',
    gap: Spacing.two,
    borderWidth: 1,
    borderRadius: 12,
    padding: Spacing.two,
    marginTop: Spacing.one,
  },
  thumbnail: {
    width: 64,
    height: 80,
    borderRadius: 8,
  },
  attachmentText: {
    flex: 1,
    gap: Spacing.half,
  },
});
