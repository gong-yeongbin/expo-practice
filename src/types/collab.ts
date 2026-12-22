// 실제 서비스(Strapi) GET /api/collaborations 응답에서 목록·상세 화면에 필요한 필드만 남긴 타입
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
  // 실제 응답은 HTML 문자열이고, 목 데이터는 일반 텍스트다.
  description: string;
  logo: StrapiImage | null;
  brand_categories: { name: string }[];
};

export type Reward = {
  name: string;
  value_price: string | null;
  value_currency: string | null;
};

export type DayOfWeek =
  'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export type OpeningHour = {
  opening_hour: string;
  closing_hour: string;
  day_of_week: DayOfWeek[];
};

export type Collab = {
  id: number;
  documentId: string;
  slug: string;
  title: string;
  // 실제 응답은 HTML 문자열이고, 목 데이터는 빈 줄로 문단을 나눈 일반 텍스트다.
  description: string;
  publishedAt: string;
  submission_deadline: string;
  tracking_status: TrackingStatus;
  offered_rewards_type: RewardType[];
  images: StrapiImage[];
  collaboration_category: CollabCategory;
  rewards: Reward[];
  acceptance_criteria: {
    min_followers: string | null;
    spoken_languages: string[];
    location_countries: string[];
  };
  content_submission_requirements: {
    target_platforms: string[];
    submission_deadline_days: number | null;
    guidelines: { value: string }[];
    collaborator_tags: { value: string }[];
    hashtags: { value: string }[];
  };
  appointment_scheduling: {
    available_start_date: string;
    available_end_date: string;
    opening_hours: OpeningHour[];
  } | null;
  address_place_name: string | null;
  address_kor: string | null;
  address_eng: string | null;
  brand_branch: { brand: Brand } | null;
  // 실제 서비스에서는 조회수·좋아요 수를 별도 API(statistic, user-likes)로 받는다.
  viewCount: number;
  likeCount: number;
};
