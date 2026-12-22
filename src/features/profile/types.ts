// 크리에이터 프로필 설정 폼의 값.
// 실제 API(/api/users/me 의 profile) 구조는 확인하지 못해 이 앱에서 정한 타입이다.
export type CreatorProfile = {
  nationality: string | null;
  residentCountry: string | null;
  languages: string[];
  socials: { instagram: string; tiktok: string };
  // 기기에서 고른 사진의 URI
  photos: string[];
  // 대표 콘텐츠 링크
  highlights: string[];
  intro: string;
  collabExperiences: string[];
};
