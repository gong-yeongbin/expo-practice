import {
  filterCollabs,
  formatMinFollowers,
  formatRewardValue,
  getCollabTags,
  getStatusLabel,
  groupOpeningHours,
} from '@/features/collabs/utils';
import { formatCount } from '@/shared/lib/format';
import type { Collab } from '@/features/collabs/types';

const NOW = new Date('2026-12-22T12:00:00');

function makeCollab(overrides: Partial<Collab> = {}): Collab {
  return {
    id: 1,
    documentId: 'doc-1',
    slug: 'collab-1',
    title: 'Collab 1',
    description: '',
    publishedAt: '2026-11-01T00:00:00.000Z',
    submission_deadline: '2027-01-31',
    tracking_status: 'Application Open',
    offered_rewards_type: ['Complementary'],
    images: [],
    collaboration_category: { name: 'Clinics', slug: 'clinics' },
    rewards: [],
    acceptance_criteria: { min_followers: null, spoken_languages: [], location_countries: [] },
    content_submission_requirements: {
      target_platforms: [],
      submission_deadline_days: null,
      guidelines: [],
      collaborator_tags: [],
      hashtags: [],
    },
    appointment_scheduling: null,
    address_place_name: null,
    address_kor: null,
    address_eng: null,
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
      acceptance_criteria: {
        min_followers: null,
        spoken_languages: ['zh'],
        location_countries: ['HK', 'TW'],
      },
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

describe('상세 화면 표기', () => {
  test('formatRewardValue 는 가격과 통화를 붙이고 가격이 없으면 null', () => {
    expect(formatRewardValue({ name: 'A', value_price: '60,000', value_currency: 'KRW' })).toBe(
      '60,000 KRW',
    );
    expect(formatRewardValue({ name: 'A', value_price: null, value_currency: null })).toBeNull();
  });

  test('formatMinFollowers 는 천 단위 구분을 넣고 값이 없으면 null', () => {
    expect(formatMinFollowers('10000')).toBe('Minimum 10,000 followers required');
    expect(formatMinFollowers(null)).toBeNull();
  });

  test('groupOpeningHours 는 요일별로 시간대를 시작 시각 순으로 묶고 빈 요일은 뺀다', () => {
    expect(
      groupOpeningHours([
        { opening_hour: '17:00:00', closing_hour: '22:00:00', day_of_week: ['monday'] },
        { opening_hour: '11:00:00', closing_hour: '15:00:00', day_of_week: ['monday', 'friday'] },
      ]),
    ).toEqual([
      { day: 'Mon', ranges: ['11:00 – 15:00', '17:00 – 22:00'] },
      { day: 'Fri', ranges: ['11:00 – 15:00'] },
    ]);
  });
});
