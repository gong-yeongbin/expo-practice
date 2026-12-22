import { MOCK_BRANDS } from '@/features/brands/mock-data';
import {
  ALL,
  brandCategoryOptions,
  brandCountryOptions,
  type BrandFilters,
  filterBrands,
  hasActiveCollab,
} from '@/features/brands/utils';

const bySlug = (slug: string) => MOCK_BRANDS.find((brand) => brand.slug === slug)!;
const slugs = (filters: Partial<BrandFilters>) =>
  filterBrands(MOCK_BRANDS, {
    query: '',
    activeOnly: false,
    category: ALL,
    country: ALL,
    ...filters,
  }).map((brand) => brand.slug);

test('모집 중인 협업이 있는 브랜드만 Active Collab 으로 본다', () => {
  // 목 데이터: clear-clinic 은 모집 중, calm-head-spa 는 모집 종료 협업만, glow-ritual 은 협업 없음
  expect(hasActiveCollab(bySlug('clear-clinic'))).toBe(true);
  expect(hasActiveCollab(bySlug('calm-head-spa'))).toBe(false);
  expect(hasActiveCollab(bySlug('glow-ritual'))).toBe(false);
});

describe('filterBrands', () => {
  test('필터가 없으면 모든 브랜드', () => {
    expect(slugs({})).toHaveLength(MOCK_BRANDS.length);
  });

  test('검색어는 이름·설명·카테고리에서 대소문자 구분 없이 찾는다', () => {
    expect(slugs({ query: 'CLEAR' })).toEqual(['clear-clinic']);
    expect(slugs({ query: 'hot spring' })).toEqual(['sakura-onsen-ryokan']);
    expect(slugs({ query: 'wellness & fitness' })).toEqual(['move-studio']);
  });

  test('Active collab 은 모집 중인 협업이 있는 브랜드만', () => {
    const result = slugs({ activeOnly: true });
    expect(result).toContain('clear-clinic');
    expect(result).not.toContain('calm-head-spa');
    expect(result).not.toContain('glow-ritual');
  });

  test('카테고리·국가 필터는 함께 적용된다', () => {
    expect(slugs({ category: 'food-beverages' })).toEqual(['sutbul-house', 'night-market-bites']);
    expect(slugs({ category: 'food-beverages', country: 'TW' })).toEqual(['night-market-bites']);
  });
});

test('필터 칩 목록은 All 다음에 데이터에 있는 값만 중복 없이 나온다', () => {
  expect(brandCountryOptions(MOCK_BRANDS)).toEqual([
    { key: ALL, label: 'All countries' },
    { key: 'KR', label: 'Korea' },
    { key: 'JP', label: 'Japan' },
    { key: 'TW', label: 'Taiwan' },
  ]);
  const categories = brandCategoryOptions(MOCK_BRANDS).map((option) => option.key);
  expect(categories[0]).toBe(ALL);
  expect(new Set(categories).size).toBe(categories.length);
});
