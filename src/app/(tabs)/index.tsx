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
import { MOCK_BRANDS } from '@/features/brands/mock-data';
import { MOCK_COLLABS } from '@/features/collabs/mock-data';
import { MOCK_FEED } from '@/features/feed/mock-data';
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

  // 실제 서비스는 내 프로필에 맞춘 협업을 보여준다. 목 데이터에서는 모집 중인 협업 앞쪽을 쓴다.
  const forYou = filterCollabs(MOCK_COLLABS, 'all', now).slice(0, PREVIEW_COUNT.collabs);
  const feed = MOCK_FEED.slice(0, PREVIEW_COUNT.feed);
  const brands = MOCK_BRANDS.slice(0, PREVIEW_COUNT.brands);

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
    >
      <View style={styles.section}>
        <View style={styles.padded}>
          <SectionHeader eyebrow="Matched to your profile" title="For you" large />
        </View>
        <FlatList
          horizontal
          data={forYou}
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
        <MoreLink href="/collabs" label="Explore more collabs →" />
      </View>

      <View style={[styles.section, styles.padded]}>
        <SectionHeader eyebrow="Community updates" title="Latest from the community" />
        {feed.map((activity) => (
          <FeedItem key={activity.id} activity={activity} now={now} />
        ))}
        <MoreLink href="/feed" label="See all posts →" />
      </View>

      <View style={[styles.section, styles.padded]}>
        <SectionHeader eyebrow="Make the first move" title="Brands to like" />
        {brands.map((brand) => (
          <BrandCard key={brand.slug} brand={brand} />
        ))}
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
