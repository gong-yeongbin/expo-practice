// 실제 서비스(Strapi) GET /api/collaborations 응답에서 목록 카드에 필요한 필드만 남긴 타입
// 필드 이름은 실제 응답과 같게 둔다.

export type RewardType = 'Complementary' | 'Gifted' | 'Paid';

export type TrackingStatus = 'Application Open' | 'Application Closed';

export type StrapiImage = {
  url: string;
  width: number;
  height: number;
};

export type CollabCategory = {
  name: string;
  slug: string;
};

export type Brand = {
  name: string;
  slug: string;
  logo: StrapiImage | null;
  brand_categories: { name: string }[];
};

export type Collab = {
  id: number;
  documentId: string;
  slug: string;
  title: string;
  publishedAt: string;
  submission_deadline: string;
  tracking_status: TrackingStatus;
  offered_rewards_type: RewardType[];
  images: StrapiImage[];
  collaboration_category: CollabCategory;
  acceptance_criteria: {
    spoken_languages: string[];
    location_countries: string[];
  };
  brand_branch: { brand: Brand } | null;
  // 실제 서비스에서는 조회수·좋아요 수를 별도 API(statistic, user-likes)로 받는다.
  viewCount: number;
  likeCount: number;
};
