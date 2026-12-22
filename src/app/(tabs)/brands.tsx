import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';

import { BrandCard } from '@/features/brands/components/brand-card';
import { Checkbox } from '@/shared/ui/checkbox';
import { FilterChips } from '@/shared/ui/filter-chips';
import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useBrands } from '@/features/brands/queries';
import { QueryStatus } from '@/shared/ui/query-status';
import { useTheme } from '@/shared/hooks/use-theme';
import {
  ALL,
  brandCategoryOptions,
  brandCountryOptions,
  filterBrands,
} from '@/features/brands/utils';

export default function BrandsScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [activeOnly, setActiveOnly] = useState(false);
  const [category, setCategory] = useState(ALL);
  const [country, setCountry] = useState(ALL);

  const brandsQuery = useBrands();
  const all = brandsQuery.data ?? [];
  const brands = filterBrands(all, { query, activeOnly, category, country });

  return (
    <FlatList
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      data={brands}
      keyExtractor={(item) => item.slug}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <BrandCard brand={item} />
        </View>
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <View style={styles.padded}>
            <ThemedText style={styles.title}>Brand Discovery</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Explore brands looking for creators. Express interest to get matched.
            </ThemedText>
          </View>

          <View style={[styles.padded, styles.controls]}>
            <View style={[styles.search, { borderColor: theme.border }]}>
              <SymbolView
                name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
                size={16}
                tintColor={theme.textSecondary}
              />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search brands, industries..."
                placeholderTextColor={theme.textSecondary}
                accessibilityLabel="Search brands"
                autoCapitalize="none"
                autoCorrect={false}
                style={[styles.searchInput, { color: theme.text }]}
              />
            </View>
            <Checkbox label="Active collab" checked={activeOnly} onChange={setActiveOnly} />
          </View>

          <FilterChips
            chips={brandCategoryOptions(all)}
            selected={category}
            onSelect={setCategory}
          />
          <FilterChips chips={brandCountryOptions(all)} selected={country} onSelect={setCountry} />
        </View>
      }
      ListEmptyComponent={
        <QueryStatus query={brandsQuery}>
          {() => (
            <ThemedText style={styles.empty} themeColor="textSecondary">
              No brands match your filters.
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
  padded: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.one,
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: 700,
  },
  controls: {
    gap: Spacing.three,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    height: 44,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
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
