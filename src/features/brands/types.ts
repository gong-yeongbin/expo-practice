import type { StrapiImage, TrackingStatus } from '@/features/collabs/types';

// 실제 서비스(Strapi) GET /api/brands/discovery 응답에서 화면에 필요한 필드만 남긴 타입
// 필드 이름은 실제 응답과 같게 둔다.
export type DiscoveryBrand = {
  id: number;
  name: string;
  name_eng: string | null;
  slug: string;
  // 실제 응답은 HTML 문자열이고, 목 데이터는 일반 텍스트다.
  description: string;
  website_url: string | null;
  logo: StrapiImage | null;
  cover_image: StrapiImage | null;
  brand_categories: { name: string; slug: string }[];
  billing_details: { billing_country: string } | null;
  social_media_links: { type: string; url: string }[];
  brand_branches: { collaborations: { tracking_status: TrackingStatus }[] }[];
  // 실제 서비스에서는 "I want to Collab" 수·조회수를 별도 API(user-likes, statistic)로 받는다.
  likeCount: number;
  viewCount: number;
};
