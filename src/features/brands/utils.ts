import { countryName } from '@/shared/lib/format';
import type { DiscoveryBrand } from '@/features/brands/types';

export function hasActiveCollab(brand: DiscoveryBrand): boolean {
  return brand.brand_branches.some((branch) =>
    branch.collaborations.some((collab) => collab.tracking_status === 'Application Open'),
  );
}

export const ALL = 'all';

export type BrandFilters = {
  query: string;
  activeOnly: boolean;
  // 'all' 또는 카테고리 slug
  category: string;
  // 'all' 또는 국가 코드
  country: string;
};

// 검색어는 브랜드 이름·설명·카테고리 이름에서 대소문자 구분 없이 찾는다.
export function filterBrands(brands: DiscoveryBrand[], filters: BrandFilters): DiscoveryBrand[] {
  const query = filters.query.trim().toLowerCase();

  return brands.filter((brand) => {
    if (filters.activeOnly && !hasActiveCollab(brand)) return false;
    if (
      filters.category !== ALL &&
      !brand.brand_categories.some((category) => category.slug === filters.category)
    ) {
      return false;
    }
    if (filters.country !== ALL && brand.billing_details?.billing_country !== filters.country) {
      return false;
    }
    if (query) {
      const haystack = [
        brand.name,
        brand.description,
        ...brand.brand_categories.map((category) => category.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });
}

// 필터 칩 목록: 맨 앞에 All, 나머지는 데이터에 있는 값만 처음 나온 순서대로
export function brandCategoryOptions(brands: DiscoveryBrand[]): { key: string; label: string }[] {
  const seen = new Map<string, string>();
  brands.forEach((brand) =>
    brand.brand_categories.forEach((category) => seen.set(category.slug, category.name)),
  );
  return [
    { key: ALL, label: 'All categories' },
    ...[...seen].map(([key, label]) => ({ key, label })),
  ];
}

export function brandCountryOptions(brands: DiscoveryBrand[]): { key: string; label: string }[] {
  const codes = new Set(
    brands.flatMap((brand) =>
      brand.billing_details ? [brand.billing_details.billing_country] : [],
    ),
  );
  return [
    { key: ALL, label: 'All countries' },
    ...[...codes].map((code) => ({ key: code, label: countryName(code) })),
  ];
}
