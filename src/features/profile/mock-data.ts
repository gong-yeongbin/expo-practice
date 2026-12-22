import type { CreatorProfile } from '@/features/profile/types';

// 로그인한 사용자(연습용 가상 계정)
export const MOCK_ME = {
  username: 'practice.creator',
};

// 막 가입한 상태처럼 비어 있는 프로필에서 시작한다.
export const INITIAL_PROFILE: CreatorProfile = {
  nationality: null,
  residentCountry: null,
  languages: [],
  socials: { instagram: '', tiktok: '' },
  photos: [],
  highlights: [],
  intro: '',
  collabExperiences: [],
};
