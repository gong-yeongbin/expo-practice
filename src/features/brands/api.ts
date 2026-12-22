import { MOCK_BRANDS } from '@/features/brands/mock-data';
import type { DiscoveryBrand } from '@/features/brands/types';
import { mockResponse } from '@/shared/api/mock-response';

// 실제 서비스의 GET /api/brands/discovery 자리. 지금은 목 데이터를 돌려준다.
export function fetchBrands(): Promise<DiscoveryBrand[]> {
  return mockResponse(MOCK_BRANDS);
}
