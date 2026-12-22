import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { getCollabTags, getStatusLabel } from '@/features/collabs/utils';
import { formatCount } from '@/shared/lib/format';
import type { Collab } from '@/features/collabs/types';

const STATUS_COLORS = {
  open: { background: '#E6F6EC', text: '#1E7B43' },
  soon: { background: '#FDE8E8', text: '#C62828' },
  closed: { background: '#EEEEF0', text: '#60646C' },
};

function statusColors(label: string) {
  if (label === 'Open') return STATUS_COLORS.open;
  if (label === 'Closed') return STATUS_COLORS.closed;
  return STATUS_COLORS.soon;
}

export function CollabCard({ collab, now }: { collab: Collab; now: Date }) {
  const theme = useTheme();
  const brand = collab.brand_branch?.brand;
  const status = getStatusLabel(collab, now);
  const statusColor = statusColors(status);
  const cover = collab.images[0];

  return (
    <View style={[styles.card, { borderColor: theme.border, backgroundColor: theme.background }]}>
      {cover && (
        <Image
          source={cover.url}
          style={[styles.cover, { aspectRatio: cover.width / cover.height }]}
          contentFit="cover"
          accessibilityLabel={collab.title}
        />
      )}

      <View style={styles.body}>
        {brand && (
          <View style={styles.brandRow}>
            {brand.logo && <Image source={brand.logo.url} style={styles.brandLogo} />}
            <View>
              <ThemedText type="smallBold">{brand.name}</ThemedText>
              <ThemedText style={styles.caption} themeColor="textSecondary">
                {brand.brand_categories[0]?.name}
              </ThemedText>
            </View>
          </View>
        )}

        <ThemedText style={[styles.title, { color: theme.primary }]}>{collab.title}</ThemedText>

        <View style={styles.tags}>
          {getCollabTags(collab).map((tag) => (
            <View key={tag} style={[styles.tag, { borderColor: theme.border }]}>
              <ThemedText style={styles.caption}>{tag}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.actionRow}>
          <View style={[styles.status, { backgroundColor: statusColor.background }]}>
            <ThemedText style={[styles.caption, { color: statusColor.text }]}>{status}</ThemedText>
          </View>
          <View style={[styles.applyButton, { backgroundColor: theme.text }]}>
            <ThemedText type="smallBold" style={{ color: theme.background }}>
              Apply →
            </ThemedText>
          </View>
        </View>

        <View style={[styles.statsRow, { borderTopColor: theme.border }]}>
          <View style={styles.stat}>
            <SymbolView
              name={{ ios: 'eye', android: 'visibility', web: 'visibility' }}
              size={14}
              tintColor={theme.textSecondary}
            />
            <ThemedText style={styles.caption} themeColor="textSecondary">
              {formatCount(collab.viewCount)}
            </ThemedText>
          </View>
          <View style={styles.stat}>
            <SymbolView
              name={{ ios: 'heart', android: 'favorite', web: 'favorite' }}
              size={14}
              tintColor={theme.textSecondary}
            />
            {collab.likeCount > 0 && (
              <ThemedText style={styles.caption} themeColor="textSecondary">
                {formatCount(collab.likeCount)}
              </ThemedText>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cover: {
    width: '100%',
  },
  body: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brandLogo: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  title: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: 700,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
  status: {
    borderRadius: 12,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  applyButton: {
    borderRadius: 18,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.two,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
});
