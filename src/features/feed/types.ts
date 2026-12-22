// 실제 서비스(Strapi) GET /api/activity-feeds 응답 항목 타입
// 필드 이름은 실제 응답과 같게 둔다.
//
// activityType 중 'brand', 'collabsApplication' 은 실제 응답에서 확인한 값이다.
// 'collaboration', 'creator' 는 화면(New Collab, New Creator)을 보고 추정한 값이다.
export type ActivityType = 'brand' | 'collabsApplication' | 'collaboration' | 'creator';

export type ActivityFeed = {
  id: number;
  activityType: ActivityType;
  triggerType: 'create';
  sourceTitle: string;
  sourceMediaUrl: string | null;
  sourceUrlSlug: string;
  metaData: { name?: string; username?: string };
  createdAt: string;
};

// 사용자가 피드에 직접 쓴 글. 실제 API 구조는 확인하지 못해 이 앱에서 정한 타입이다.
export type UserPost = {
  id: string;
  author: { username: string };
  body: string;
  createdAt: string;
};

// 피드 화면에 섞여 나오는 항목
export type FeedEntry =
  { kind: 'activity'; activity: ActivityFeed } | { kind: 'post'; post: UserPost };
