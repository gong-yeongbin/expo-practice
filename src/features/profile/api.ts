import { INITIAL_PROFILE, MOCK_ME } from '@/features/profile/mock-data';
import type { CreatorProfile } from '@/features/profile/types';
import { mockResponse } from '@/shared/api/mock-response';

// 목 서버에 저장된 프로필. 서버가 없으니 메모리에만 두고, 앱을 다시 켜면 처음 상태로 돌아간다.
let savedProfile: CreatorProfile = INITIAL_PROFILE;

export type Me = typeof MOCK_ME;

export function fetchMe(): Promise<Me> {
  return mockResponse(MOCK_ME);
}

export function fetchProfile(): Promise<CreatorProfile> {
  return mockResponse(savedProfile);
}

export function saveProfile(profile: CreatorProfile): Promise<CreatorProfile> {
  savedProfile = profile;
  return mockResponse(savedProfile);
}

// 테스트끼리 저장한 프로필이 섞이지 않게 처음 상태로 되돌린다.
export function resetMockProfile() {
  savedProfile = INITIAL_PROFILE;
}
