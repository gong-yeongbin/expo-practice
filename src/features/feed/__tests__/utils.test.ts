import {
  describeActivity,
  feedEntryKey,
  formatRelativeTime,
  mergeFeed,
} from '@/features/feed/utils';
import type { ActivityFeed, UserPost } from '@/features/feed/types';

function makeActivity(overrides: Partial<ActivityFeed>): ActivityFeed {
  return {
    id: 1,
    activityType: 'collaboration',
    triggerType: 'create',
    sourceTitle: 'Some Collab',
    sourceMediaUrl: null,
    sourceUrlSlug: 'some-collab',
    metaData: {},
    createdAt: '2026-12-22T00:00:00.000Z',
    ...overrides,
  };
}

describe('describeActivity', () => {
  test('신청 활동은 사용자 이름과 협업 제목으로 문장을 만들고 협업 상세로 연결한다', () => {
    const view = describeActivity(
      makeActivity({ activityType: 'collabsApplication', metaData: { username: 'mina' } }),
    );
    expect(view).toEqual({
      badge: 'New Applicant',
      group: 'Collaboration Update',
      text: 'mina just applied to Some Collab',
      href: { pathname: '/collabs/[slug]', params: { slug: 'some-collab' } },
    });
  });

  test('새 브랜드·새 크리에이터는 아직 연결할 화면이 없다', () => {
    const brand = describeActivity(
      makeActivity({ activityType: 'brand', metaData: { name: 'Glow Ritual' } }),
    );
    expect(brand.text).toBe('Glow Ritual joined Exprivé');
    expect(brand.href).toBeNull();

    const creator = describeActivity(
      makeActivity({ activityType: 'creator', metaData: { username: 'jun' } }),
    );
    expect(creator.badge).toBe('New Creator');
    expect(creator.href).toBeNull();
  });
});

describe('formatRelativeTime', () => {
  const now = new Date('2026-12-22T06:00:00.000Z');

  test.each([
    ['2026-12-22T05:59:30.000Z', '< 1m ago'],
    ['2026-12-22T05:28:00.000Z', '32m ago'],
    ['2026-12-22T03:00:00.000Z', '3h ago'],
    ['2026-12-20T06:00:00.000Z', '2d ago'],
  ])('%s → %s', (date, expected) => {
    expect(formatRelativeTime(date, now)).toBe(expected);
  });
});

test('mergeFeed 는 사용자 글과 활동을 최신순으로 섞는다', () => {
  const post: UserPost = {
    id: 'p1',
    author: { username: 'me' },
    body: 'hello',
    createdAt: '2026-12-22T03:00:00.000Z',
  };
  const newer = makeActivity({ id: 1, createdAt: '2026-12-22T05:00:00.000Z' });
  const older = makeActivity({ id: 2, createdAt: '2026-12-22T01:00:00.000Z' });

  expect(mergeFeed([post], [older, newer]).map(feedEntryKey)).toEqual([
    'activity-1',
    'post-p1',
    'activity-2',
  ]);
});
