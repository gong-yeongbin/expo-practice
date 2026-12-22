import { type Href, Link } from 'expo-router';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { BrandCard } from '@/features/brands/components/brand-card';
import { CollabCard } from '@/features/collabs/components/collab-card';
import { FeedItem } from '@/features/feed/components/feed-item';
import { SectionHeader } from '@/shared/ui/section-header';
import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useBrands } from '@/features/brands/queries';
import { useCollabs } from '@/features/collabs/queries';
import { useActivities } from '@/features/feed/queries';
import { QueryStatus } from '@/shared/ui/query-status';
import { useTheme } from '@/shared/hooks/use-theme';
import { filterCollabs } from '@/features/collabs/utils';

const PREVIEW_COUNT = { collabs: 4, feed: 2, brands: 4 };

function MoreLink({ href, label }: { href: Href; label: string }) {
  const theme = useTheme();
  return (
    <Link href={href} style={styles.moreLink}>
      <ThemedText type="smallBold" style={{ color: theme.primary }}>
        {label}
      </ThemedText>
    </Link>
  );
}

export default function HomeScreen() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const now = new Date();
  const cardWidth = width * 0.8;

  const collabs = useCollabs();
  const activities = useActivities();
  const brands = useBrands();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
    >
      <View style={styles.section}>
        <View style={styles.padded}>
          <SectionHeader eyebrow="Matched to your profile" title="For you" large />
        </View>
        <QueryStatus query={collabs}>
          {(data) => (
            <FlatList
              horizontal
              // 실제 서비스는 내 프로필에 맞춘 협업을 보여준다. 목 데이터에서는 모집 중인 협업 앞쪽을 쓴다.
              data={filterCollabs(data, 'all', now).slice(0, PREVIEW_COUNT.collabs)}
              keyExtractor={(item) => item.documentId}
              showsHorizontalScrollIndicator={false}
              snapToInterval={cardWidth + Spacing.three}
              decelerationRate="fast"
              contentContainerStyle={styles.carousel}
              renderItem={({ item }) => (
                <Link href={{ pathname: '/collabs/[slug]', params: { slug: item.slug } }} asChild>
                  <Pressable
                    style={{ width: cardWidth }}
                    accessibilityRole="link"
                    accessibilityLabel={item.title}
                  >
                    <CollabCard collab={item} now={now} />
                  </Pressable>
                </Link>
              )}
            />
          )}
        </QueryStatus>
        <MoreLink href="/collabs" label="Explore more collabs →" />
      </View>

      <View style={[styles.section, styles.padded]}>
        <SectionHeader eyebrow="Community updates" title="Latest from the community" />
        <QueryStatus query={activities}>
          {(data) =>
            data
              .slice(0, PREVIEW_COUNT.feed)
              .map((activity) => <FeedItem key={activity.id} activity={activity} now={now} />)
          }
        </QueryStatus>
        <MoreLink href="/feed" label="See all posts →" />
      </View>

      <View style={[styles.section, styles.padded]}>
        <SectionHeader eyebrow="Make the first move" title="Brands to like" />
        <QueryStatus query={brands}>
          {(data) =>
            data
              .slice(0, PREVIEW_COUNT.brands)
              .map((brand) => <BrandCard key={brand.slug} brand={brand} />)
          }
        </QueryStatus>
        <MoreLink href="/brands" label="See all brands →" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: Spacing.four,
    paddingBottom: Spacing.five,
    gap: Spacing.five,
  },
  section: {
    gap: Spacing.three,
  },
  padded: {
    paddingHorizontal: Spacing.three,
  },
  carousel: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  moreLink: {
    alignSelf: 'center',
    paddingVertical: Spacing.two,
  },
});
