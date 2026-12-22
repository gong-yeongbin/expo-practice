import { filterCollabs, formatCount, getCollabTags, getStatusLabel } from '@/lib/collab';
import type { Collab } from '@/types/collab';

const NOW = new Date('2026-12-22T12:00:00');

function makeCollab(overrides: Partial<Collab> = {}): Collab {
  return {
    id: 1,
    documentId: 'doc-1',
    slug: 'collab-1',
    title: 'Collab 1',
    publishedAt: '2026-11-01T00:00:00.000Z',
    submission_deadline: '2027-01-31',
    tracking_status: 'Application Open',
    offered_rewards_type: ['Complementary'],
    images: [],
    collaboration_category: { name: 'Clinics', slug: 'clinics' },
    acceptance_criteria: { spoken_languages: [], location_countries: [] },
    brand_branch: null,
    viewCount: 0,
    likeCount: 0,
    ...overrides,
  };
}

describe('filterCollabs', () => {
  const clinic = makeCollab({ documentId: 'clinic' });
  const food = makeCollab({
    documentId: 'food',
    collaboration_category: { name: 'Food & Beverages', slug: 'food-beverages' },
    publishedAt: '2026-12-20T00:00:00.000Z',
  });
  const closed = makeCollab({ documentId: 'closed', tracking_status: 'Application Closed' });
  const all = [clinic, food, closed];
  const ids = (list: Collab[]) => list.map((c) => c.documentId);

  test('All 은 모집 중인 협업만 보여준다', () => {
    expect(ids(filterCollabs(all, 'all', NOW))).toEqual(['clinic', 'food']);
  });

  test('카테고리 필터는 해당 카테고리의 모집 중인 협업만 보여준다', () => {
    expect(ids(filterCollabs(all, 'food-beverages', NOW))).toEqual(['food']);
    expect(ids(filterCollabs(all, 'events', NOW))).toEqual([]);
  });

  test('New 는 14일 이내에 게시된 협업만 보여준다', () => {
    expect(ids(filterCollabs(all, 'new', NOW))).toEqual(['food']);
  });

  test('Past 는 모집이 끝난 협업만 보여준다', () => {
    expect(ids(filterCollabs(all, 'past', NOW))).toEqual(['closed']);
  });
});

describe('getStatusLabel', () => {
  test('마감이 7일 넘게 남으면 Open', () => {
    expect(getStatusLabel(makeCollab({ submission_deadline: '2027-01-31' }), NOW)).toBe('Open');
  });

  test('마감이 7일 이하로 남으면 오늘을 포함한 남은 일수', () => {
    expect(getStatusLabel(makeCollab({ submission_deadline: '2026-12-22' }), NOW)).toBe(
      '1 days left',
    );
    expect(getStatusLabel(makeCollab({ submission_deadline: '2026-12-28' }), NOW)).toBe(
      '7 days left',
    );
    expect(getStatusLabel(makeCollab({ submission_deadline: '2026-12-29' }), NOW)).toBe('Open');
  });

  test('마감일이 지났거나 모집이 끝나면 Closed (음수 일수를 보여주지 않음)', () => {
    expect(getStatusLabel(makeCollab({ submission_deadline: '2026-11-01' }), NOW)).toBe('Closed');
    expect(getStatusLabel(makeCollab({ tracking_status: 'Application Closed' }), NOW)).toBe(
      'Closed',
    );
  });
});

describe('getCollabTags', () => {
  test('언어, 국가, 보상 유형 순으로 만들고 국가가 여러 개면 +N 으로 줄인다', () => {
    const collab = makeCollab({
      acceptance_criteria: { spoken_languages: ['zh'], location_countries: ['HK', 'TW'] },
      offered_rewards_type: ['Paid', 'Complementary'],
    });
    expect(getCollabTags(collab)).toEqual(['Chinese', 'Hong Kong +1', 'Paid', 'Complementary']);
  });

  test('언어와 국가가 없으면 보상 유형만', () => {
    expect(getCollabTags(makeCollab())).toEqual(['Complementary']);
  });
});

test('formatCount 는 1000 이상을 K 로 줄인다', () => {
  expect(formatCount(999)).toBe('999');
  expect(formatCount(1830)).toBe('1.8K');
});
