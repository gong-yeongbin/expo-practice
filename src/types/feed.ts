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
