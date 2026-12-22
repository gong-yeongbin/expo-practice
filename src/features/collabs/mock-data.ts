import type { Brand, Collab, OpeningHour, StrapiImage } from '@/features/collabs/types';

// 연습용 목 데이터. 브랜드와 협업은 모두 가상이고, 이미지는 picsum 자리표시 이미지다.

function image(seed: string, width = 600, height = 750): StrapiImage {
  return { url: `https://picsum.photos/seed/${seed}/${width}/${height}`, width, height };
}

function images(seed: string, count = 3): StrapiImage[] {
  return Array.from({ length: count }, (_, i) => image(`${seed}-${i + 1}`));
}

function brand(name: string, slug: string, category: string, description: string): Brand {
  return {
    name,
    slug,
    description,
    logo: image(`${slug}-logo`, 96, 96),
    brand_categories: [{ name: category }],
  };
}

const WEEKDAYS: OpeningHour['day_of_week'] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
];
const WEEKEND: OpeningHour['day_of_week'] = ['saturday', 'sunday'];

// 협업마다 다른 값만 넘기고 나머지는 이 기본값을 쓴다.
type CollabInput = Pick<
  Collab,
  | 'id'
  | 'slug'
  | 'title'
  | 'description'
  | 'publishedAt'
  | 'submission_deadline'
  | 'collaboration_category'
  | 'viewCount'
  | 'likeCount'
> &
  Partial<Collab>;

function collab(input: CollabInput): Collab {
  return {
    documentId: `mock-collab-${input.id}`,
    tracking_status: 'Application Open',
    offered_rewards_type: ['Complementary'],
    images: images(input.slug),
    rewards: [],
    acceptance_criteria: {
      min_followers: '1000',
      spoken_languages: [],
      location_countries: ['KR'],
    },
    content_submission_requirements: {
      target_platforms: ['instagram'],
      submission_deadline_days: 7,
      guidelines: [
        { value: 'Post 1 Reel showing the experience' },
        { value: 'Share your honest review' },
      ],
      collaborator_tags: [{ value: '@exprivenow' }],
      hashtags: [{ value: '#koreatravel' }],
    },
    appointment_scheduling: null,
    address_place_name: null,
    address_kor: null,
    address_eng: null,
    brand_branch: null,
    ...input,
  };
}

export const MOCK_COLLABS: Collab[] = [
  collab({
    id: 1,
    slug: 'hanok-tea-ceremony-in-bukchon',
    title: 'Traditional Tea Ceremony at Dawon Hanok, Bukchon',
    description:
      'Step into a 100-year-old hanok in Bukchon and join a guided Korean tea ceremony. Learn how to brew and serve traditional green tea, then enjoy seasonal rice cakes in the courtyard.\n\nA calm, photogenic spot for travel and culture creators.',
    publishedAt: '2026-12-18T09:00:00.000Z',
    submission_deadline: '2026-12-23',
    collaboration_category: { name: 'Travel & Attractions', slug: 'travel-attractions' },
    acceptance_criteria: {
      min_followers: '1000',
      spoken_languages: ['en'],
      location_countries: ['KR'],
    },
    rewards: [{ name: 'Tea ceremony for one', value_price: '45,000', value_currency: 'KRW' }],
    appointment_scheduling: {
      available_start_date: '2026-12-26',
      available_end_date: '2027-01-24',
      opening_hours: [
        { opening_hour: '10:00:00', closing_hour: '18:00:00', day_of_week: WEEKDAYS },
        { opening_hour: '11:00:00', closing_hour: '16:00:00', day_of_week: WEEKEND },
      ],
    },
    address_place_name: '다원 한옥 (북촌)',
    address_kor: '서울 종로구 북촌로 00',
    address_eng: '00 Bukchon-ro, Jongno-gu, Seoul',
    brand_branch: {
      brand: brand(
        'Dawon Hanok',
        'dawon-hanok',
        'Travel & Attractions',
        'A hanok tea house in Bukchon offering traditional tea ceremonies and seasonal desserts.',
      ),
    },
    viewCount: 154,
    likeCount: 3,
  }),
  collab({
    id: 2,
    slug: 'personal-color-analysis-at-lumi-studio',
    title: 'Personal Color Analysis at Lumi Studio, Seongsu',
    description:
      'Find the colors that bring out your natural beauty. A 1:1 personal color consultation with draping, makeup tips and a style guide you can keep.',
    publishedAt: '2026-12-10T09:00:00.000Z',
    submission_deadline: '2026-12-24',
    collaboration_category: { name: 'Beauty Service', slug: 'beauty-service' },
    acceptance_criteria: {
      min_followers: '3000',
      spoken_languages: ['en'],
      location_countries: ['KR'],
    },
    rewards: [
      { name: 'Personal color consultation', value_price: '120,000', value_currency: 'KRW' },
    ],
    appointment_scheduling: {
      available_start_date: '2026-12-26',
      available_end_date: '2027-01-15',
      opening_hours: [
        { opening_hour: '11:00:00', closing_hour: '20:00:00', day_of_week: WEEKDAYS },
      ],
    },
    address_place_name: '루미 스튜디오 (성수)',
    address_kor: '서울 성동구 성수이로 00',
    address_eng: '00 Seongsui-ro, Seongdong-gu, Seoul',
    brand_branch: {
      brand: brand(
        'Lumi Studio',
        'lumi-studio',
        'Beauty & Personal Care',
        'A personal color and image consulting studio in Seongsu.',
      ),
    },
    viewCount: 291,
    likeCount: 1,
  }),
  collab({
    id: 3,
    slug: 'skin-booster-treatment-at-clear-clinic',
    title: 'Skin Booster Treatment at Clear Clinic, Gangnam [PAID]',
    description:
      'Experience a skin booster treatment at a dermatology clinic in Gangnam. Includes a skin consultation before the treatment and aftercare guidance.\n\nA content fee is paid in addition to the treatment, based on your follower count and engagement.',
    publishedAt: '2026-11-20T09:00:00.000Z',
    submission_deadline: '2027-01-30',
    offered_rewards_type: ['Paid', 'Complementary'],
    collaboration_category: { name: 'Clinics', slug: 'clinics' },
    acceptance_criteria: {
      min_followers: '10000',
      spoken_languages: ['en'],
      location_countries: ['KR'],
    },
    rewards: [{ name: 'Skin booster treatment', value_price: null, value_currency: null }],
    content_submission_requirements: {
      target_platforms: ['instagram', 'tiktok'],
      submission_deadline_days: 14,
      guidelines: [
        { value: 'Draft submission before posting is required' },
        { value: 'Show the consultation and the treatment process' },
      ],
      collaborator_tags: [{ value: '@exprivenow' }, { value: '@clearclinic' }],
      hashtags: [{ value: '#skinbooster' }, { value: '#gangnamclinic' }],
    },
    appointment_scheduling: {
      available_start_date: '2026-12-10',
      available_end_date: '2027-01-29',
      opening_hours: [
        { opening_hour: '10:00:00', closing_hour: '13:00:00', day_of_week: WEEKDAYS },
        { opening_hour: '14:00:00', closing_hour: '19:00:00', day_of_week: WEEKDAYS },
        { opening_hour: '10:00:00', closing_hour: '15:00:00', day_of_week: ['saturday'] },
      ],
    },
    address_place_name: '클리어 클리닉 (강남)',
    address_kor: '서울 강남구 강남대로 00',
    address_eng: '00 Gangnam-daero, Gangnam-gu, Seoul',
    brand_branch: {
      brand: brand(
        'Clear Clinic',
        'clear-clinic',
        'Medical & Clinics',
        'A dermatology clinic in Gangnam focused on skin boosters and laser treatments.',
      ),
    },
    viewCount: 1830,
    likeCount: 12,
  }),
  collab({
    id: 4,
    slug: 'korean-bbq-dinner-at-sutbul-house',
    title: 'Korean BBQ Dinner for Two at Sutbul House, Mapo',
    description:
      'Bring a friend and share a charcoal-grilled Korean BBQ dinner for two. Pork belly, marinated galbi and side dishes, grilled at your table.',
    publishedAt: '2026-12-20T09:00:00.000Z',
    submission_deadline: '2027-01-24',
    collaboration_category: { name: 'Food & Beverages', slug: 'food-beverages' },
    rewards: [{ name: 'BBQ dinner for two', value_price: '70,000', value_currency: 'KRW' }],
    appointment_scheduling: {
      available_start_date: '2026-12-26',
      available_end_date: '2027-01-24',
      opening_hours: [
        { opening_hour: '17:00:00', closing_hour: '23:00:00', day_of_week: WEEKDAYS },
        { opening_hour: '12:00:00', closing_hour: '23:00:00', day_of_week: WEEKEND },
      ],
    },
    address_place_name: '숯불 하우스 (마포)',
    address_kor: '서울 마포구 마포대로 00',
    address_eng: '00 Mapo-daero, Mapo-gu, Seoul',
    brand_branch: {
      brand: brand(
        'Sutbul House',
        'sutbul-house',
        'Food & Beverages',
        'A charcoal Korean BBQ restaurant in Mapo.',
      ),
    },
    viewCount: 1,
    likeCount: 0,
  }),
  collab({
    id: 5,
    slug: 'vegan-cushion-launch-gifting',
    title: 'Vegan Cushion Foundation Launch Gifting',
    description:
      'Be one of the first to try our new vegan cushion foundation. We will ship the full-size product and a refill to your address.',
    publishedAt: '2026-11-28T09:00:00.000Z',
    submission_deadline: '2027-01-10',
    offered_rewards_type: ['Gifted'],
    collaboration_category: { name: 'Beauty Brands', slug: 'beauty-brands' },
    acceptance_criteria: {
      min_followers: '2000',
      spoken_languages: ['ja'],
      location_countries: ['JP', 'KR'],
    },
    rewards: [
      { name: 'Cushion foundation + refill', value_price: '38,000', value_currency: 'KRW' },
    ],
    brand_branch: {
      brand: brand(
        'Petal Lab',
        'petal-lab',
        'Beauty & Personal Care',
        'A vegan K-beauty brand making base makeup for sensitive skin.',
      ),
    },
    viewCount: 410,
    likeCount: 5,
  }),
  collab({
    id: 6,
    slug: 'travel-safety-app-campaign',
    title: '[PAID] SafeTrip Travel Safety App Campaign',
    description:
      'Show your audience how you stay safe while traveling with the SafeTrip app. Paid campaign for travel creators anywhere in the world.',
    publishedAt: '2026-10-15T09:00:00.000Z',
    submission_deadline: '2027-02-15',
    offered_rewards_type: ['Paid'],
    collaboration_category: { name: 'Apps & Services', slug: 'apps-services' },
    acceptance_criteria: {
      min_followers: '5000',
      spoken_languages: ['en'],
      location_countries: [],
    },
    rewards: [{ name: 'Content fee', value_price: '300', value_currency: 'USD' }],
    viewCount: 1024,
    likeCount: 8,
  }),
  collab({
    id: 7,
    slug: 'body-conditioning-at-move-studio',
    title: '1:1 Body Conditioning Care at Move Studio, Suwon',
    description:
      'A 1:1 body conditioning session with myofascial release and passive stretching, tailored after a short consultation.',
    publishedAt: '2026-12-19T09:00:00.000Z',
    submission_deadline: '2027-01-20',
    collaboration_category: { name: 'Others', slug: 'others' },
    rewards: [{ name: 'Body conditioning session', value_price: '90,000', value_currency: 'KRW' }],
    appointment_scheduling: {
      available_start_date: '2026-12-22',
      available_end_date: '2027-01-20',
      opening_hours: [
        {
          opening_hour: '07:00:00',
          closing_hour: '21:00:00',
          day_of_week: [...WEEKDAYS, ...WEEKEND],
        },
      ],
    },
    address_place_name: '무브 스튜디오 (수원)',
    address_kor: '경기 수원시 팔달구 00',
    address_eng: '00 Paldal-gu, Suwon',
    brand_branch: {
      brand: brand(
        'Move Studio',
        'move-studio',
        'Wellness & Fitness',
        'A 1:1 body alignment and conditioning studio near Suwon City Hall Station.',
      ),
    },
    viewCount: 80,
    likeCount: 0,
  }),
  collab({
    id: 8,
    slug: 'winter-lantern-festival-tour',
    title: '[Free Tour] Winter Lantern Festival Day Tour',
    description:
      'Join a free day tour to a winter lantern festival, including round-trip transport from Seoul and the lighting ceremony at night.',
    publishedAt: '2026-12-05T09:00:00.000Z',
    submission_deadline: '2026-12-26',
    collaboration_category: { name: 'Events', slug: 'events' },
    acceptance_criteria: {
      min_followers: '1000',
      spoken_languages: ['zh'],
      location_countries: ['TW', 'HK'],
    },
    rewards: [{ name: 'Day tour with transport', value_price: null, value_currency: null }],
    viewCount: 236,
    likeCount: 2,
  }),
  collab({
    id: 9,
    slug: 'autumn-head-spa-experience',
    title: 'Autumn Head Spa & Scalp Care Experience',
    description: 'A head spa and scalp care experience with a scalp diagnosis.',
    publishedAt: '2026-09-01T09:00:00.000Z',
    submission_deadline: '2026-10-31',
    tracking_status: 'Application Closed',
    collaboration_category: { name: 'Beauty Service', slug: 'beauty-service' },
    acceptance_criteria: {
      min_followers: '1000',
      spoken_languages: ['en'],
      location_countries: ['KR'],
    },
    brand_branch: {
      brand: brand(
        'Calm Head Spa',
        'calm-head-spa',
        'Beauty & Personal Care',
        'A head spa salon specializing in scalp care.',
      ),
    },
    viewCount: 314,
    likeCount: 2,
  }),
];

export function findCollab(slug: string): Collab | undefined {
  return MOCK_COLLABS.find((item) => item.slug === slug);
}
