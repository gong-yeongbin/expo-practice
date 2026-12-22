import { MOCK_BRANDS } from '@/data/brands';
import { hasActiveCollab } from '@/lib/brand';

const bySlug = (slug: string) => MOCK_BRANDS.find((brand) => brand.slug === slug)!;

test('모집 중인 협업이 있는 브랜드만 Active Collab 으로 본다', () => {
  // 목 데이터: clear-clinic 은 모집 중, calm-head-spa 는 모집 종료 협업만, glow-ritual 은 협업 없음
  expect(hasActiveCollab(bySlug('clear-clinic'))).toBe(true);
  expect(hasActiveCollab(bySlug('calm-head-spa'))).toBe(false);
  expect(hasActiveCollab(bySlug('glow-ritual'))).toBe(false);
});
