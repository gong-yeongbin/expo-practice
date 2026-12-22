import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { hasActiveCollab } from '@/features/brands/utils';
import { countryName, formatCount } from '@/shared/lib/format';
import type { DiscoveryBrand } from '@/features/brands/types';

const LOGO_SIZE = 64;

export function BrandCard({ brand }: { brand: DiscoveryBrand }) {
  const theme = useTheme();
  const country = brand.billing_details?.billing_country;
  const meta = [country && countryName(country), brand.brand_categories[0]?.name]
    .filter(Boolean)
    .join(' · ');

  return (
    <View style={[styles.card, { borderColor: theme.border, backgroundColor: theme.background }]}>
      <View>
        {brand.cover_image ? (
          <Image source={brand.cover_image.url} style={styles.cover} contentFit="cover" />
        ) : (
          <View style={[styles.cover, { backgroundColor: theme.backgroundElement }]} />
        )}
        <View style={[styles.likePill, { backgroundColor: theme.background }]}>
          <SymbolView
            name={{ ios: 'heart', android: 'favorite', web: 'favorite' }}
            size={14}
            tintColor={theme.text}
          />
          <ThemedText type="smallBold">{brand.likeCount} I want to Collab</ThemedText>
        </View>
        {brand.logo && (
          <Image source={brand.logo.url} style={[styles.logo, { borderColor: theme.background }]} />
        )}
      </View>

      <View style={styles.body}>
        <ThemedText style={styles.name}>{brand.name}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {meta}
        </ThemedText>
        <ThemedText type="small" numberOfLines={2}>
          {brand.description}
        </ThemedText>
        {hasActiveCollab(brand) && (
          <ThemedText type="smallBold" style={styles.active}>
            Active Collab available
          </ThemedText>
        )}
        <View style={[styles.footer, { borderTopColor: theme.border }]}>
          <SymbolView
            name={{ ios: 'eye', android: 'visibility', web: 'visibility' }}
            size={14}
            tintColor={theme.textSecondary}
          />
          <ThemedText type="small" themeColor="textSecondary">
            {formatCount(brand.viewCount)}
          </ThemedText>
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
    aspectRatio: 8 / 3,
  },
  likePill: {
    position: 'absolute',
    top: Spacing.two,
    right: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    borderRadius: 16,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  logo: {
    position: 'absolute',
    left: Spacing.three,
    bottom: -LOGO_SIZE / 2,
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    borderRadius: 12,
    borderWidth: 3,
  },
  body: {
    padding: Spacing.three,
    paddingTop: LOGO_SIZE / 2 + Spacing.two,
    gap: Spacing.one,
  },
  name: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: 700,
  },
  active: {
    color: '#B7791F',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.two,
    marginTop: Spacing.one,
  },
});
