import type { Href } from 'expo-router';

import type { ActivityFeed, FeedEntry, UserPost } from '@/features/feed/types';

export type ActivityView = {
  badge: string;
  group: string;
  text: string;
  // 누르면 이동할 화면. 아직 화면이 없는 대상(브랜드 상세, 크리에이터 프로필)은 null
  href: Href | null;
};

export function describeActivity(activity: ActivityFeed): ActivityView {
  const { metaData, sourceTitle, sourceUrlSlug } = activity;
  const collabHref: Href = { pathname: '/collabs/[slug]', params: { slug: sourceUrlSlug } };

  switch (activity.activityType) {
    case 'collabsApplication':
      return {
        badge: 'New Applicant',
        group: 'Collaboration Update',
        text: `${metaData.username} just applied to ${sourceTitle}`,
        href: collabHref,
      };
    case 'collaboration':
      return {
        badge: 'New Collab',
        group: 'Platform Update',
        text: sourceTitle,
        href: collabHref,
      };
    case 'brand':
      return {
        badge: 'New Brand',
        group: 'Platform Update',
        text: `${metaData.name ?? sourceTitle} joined Exprivé`,
        href: null,
      };
    case 'creator':
      return {
        badge: 'New Creator',
        group: 'Community Update',
        text: `${metaData.username ?? sourceTitle} joined Exprivé`,
        href: null,
      };
  }
}

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

// "< 1m ago", "32m ago", "3h ago", "2d ago"
export function formatRelativeTime(date: string, now: Date): string {
  const diff = now.getTime() - new Date(date).getTime();
  if (diff < MINUTE_MS) return '< 1m ago';
  if (diff < HOUR_MS) return `${Math.floor(diff / MINUTE_MS)}m ago`;
  if (diff < DAY_MS) return `${Math.floor(diff / HOUR_MS)}h ago`;
  return `${Math.floor(diff / DAY_MS)}d ago`;
}

export const POST_MAX_LENGTH = 280;

// 사용자 글과 활동을 합쳐 최신순으로 정렬한다.
export function mergeFeed(posts: UserPost[], activities: ActivityFeed[]): FeedEntry[] {
  const entries: FeedEntry[] = [
    ...posts.map((post) => ({ kind: 'post' as const, post })),
    ...activities.map((activity) => ({ kind: 'activity' as const, activity })),
  ];
  const time = (entry: FeedEntry) =>
    new Date(entry.kind === 'post' ? entry.post.createdAt : entry.activity.createdAt).getTime();
  return entries.sort((a, b) => time(b) - time(a));
}

export function feedEntryKey(entry: FeedEntry): string {
  return entry.kind === 'post' ? `post-${entry.post.id}` : `activity-${entry.activity.id}`;
}
