import { findCollab, MOCK_COLLABS } from '@/features/collabs/mock-data';
import type { Collab } from '@/features/collabs/types';
import { mockResponse } from '@/shared/api/mock-response';

// 실제 서비스의 GET /api/collaborations, GET /api/collaborations/{slug} 자리. 지금은 목 데이터를 돌려준다.
export function fetchCollabs(): Promise<Collab[]> {
  return mockResponse(MOCK_COLLABS);
}

export function fetchCollab(slug: string): Promise<Collab | null> {
  return mockResponse(findCollab(slug) ?? null);
}
