import { MOCK_COLLABS } from '@/features/collabs/mock-data';
import type { DiscoveryBrand } from '@/features/brands/types';
import type { StrapiImage } from '@/features/collabs/types';

// 연습용 목 데이터. 브랜드는 모두 가상이고, 이미지는 picsum 자리표시 이미지다.

function image(seed: string, width: number, height: number): StrapiImage {
  return { url: `https://picsum.photos/seed/${seed}/${width}/${height}`, width, height };
}

type BrandInput = Pick<
  DiscoveryBrand,
  'id' | 'name' | 'slug' | 'description' | 'likeCount' | 'viewCount'
> & {
  category: { name: string; slug: string };
  country: string;
  instagram?: string;
};

// 브랜드의 협업 목록은 협업 목 데이터에서 같은 브랜드 slug 를 찾아 채운다.
function brand({ category, country, instagram, ...input }: BrandInput): DiscoveryBrand {
  const collaborations = MOCK_COLLABS.filter(
    (collab) => collab.brand_branch?.brand.slug === input.slug,
  ).map((collab) => ({ tracking_status: collab.tracking_status }));

  return {
    name_eng: null,
    website_url: null,
    logo: image(`${input.slug}-logo`, 96, 96),
    cover_image: image(`${input.slug}-cover`, 960, 360),
    brand_categories: [category],
    billing_details: { billing_country: country },
    social_media_links: instagram ? [{ type: 'instagram', url: instagram }] : [],
    brand_branches: [{ collaborations }],
    ...input,
  };
}

const BEAUTY = { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' };
const FOOD = { name: 'Food & Beverages', slug: 'food-beverages' };
const WELLNESS = { name: 'Wellness & Fitness', slug: 'wellness-fitness' };
const MEDICAL = { name: 'Medical & Clinics', slug: 'medical-clinics' };
const TRAVEL = { name: 'Travel & Attractions', slug: 'travel-attractions' };

export const MOCK_BRANDS: DiscoveryBrand[] = [
  brand({
    id: 1,
    name: 'Sutbul House',
    slug: 'sutbul-house',
    description:
      'A charcoal Korean BBQ restaurant in Mapo, grilling pork belly and galbi at your table.',
    category: FOOD,
    country: 'KR',
    instagram: 'sutbul_house',
    likeCount: 5,
    viewCount: 120,
  }),
  brand({
    id: 2,
    name: 'Move Studio',
    slug: 'move-studio',
    description:
      'A 1:1 body alignment and conditioning studio near Suwon City Hall Station. One client per time slot.',
    category: WELLNESS,
    country: 'KR',
    instagram: 'move_studio',
    likeCount: 3,
    viewCount: 64,
  }),
  brand({
    id: 3,
    name: 'Clear Clinic',
    slug: 'clear-clinic',
    description: 'A dermatology clinic in Gangnam focused on skin boosters and laser treatments.',
    category: MEDICAL,
    country: 'KR',
    instagram: 'clear_clinic',
    likeCount: 27,
    viewCount: 410,
  }),
  brand({
    id: 4,
    name: 'Lumi Studio',
    slug: 'lumi-studio',
    description: 'A personal color and image consulting studio in Seongsu.',
    category: BEAUTY,
    country: 'KR',
    instagram: 'lumi_studio',
    likeCount: 4,
    viewCount: 30,
  }),
  brand({
    id: 5,
    name: 'Petal Lab',
    slug: 'petal-lab',
    description: 'A vegan K-beauty brand making base makeup for sensitive skin.',
    category: BEAUTY,
    country: 'KR',
    likeCount: 9,
    viewCount: 88,
  }),
  brand({
    id: 6,
    name: 'Dawon Hanok',
    slug: 'dawon-hanok',
    description:
      'A hanok tea house in Bukchon offering traditional tea ceremonies and seasonal desserts.',
    category: TRAVEL,
    country: 'KR',
    likeCount: 2,
    viewCount: 41,
  }),
  brand({
    id: 7,
    name: 'Calm Head Spa',
    slug: 'calm-head-spa',
    description: 'A head spa salon specializing in scalp care.',
    category: BEAUTY,
    country: 'KR',
    likeCount: 1,
    viewCount: 19,
  }),
  brand({
    id: 8,
    name: 'Glow Ritual',
    slug: 'glow-ritual',
    description: 'Active wellness skincare built for people on the move.',
    category: BEAUTY,
    country: 'KR',
    likeCount: 1,
    viewCount: 7,
  }),
  brand({
    id: 9,
    name: 'Sakura Onsen Ryokan',
    slug: 'sakura-onsen-ryokan',
    description: 'A family-run hot spring inn in Hakone with private open-air baths.',
    category: TRAVEL,
    country: 'JP',
    instagram: 'sakura_onsen',
    likeCount: 6,
    viewCount: 52,
  }),
  brand({
    id: 10,
    name: 'Night Market Bites',
    slug: 'night-market-bites',
    description: 'Street food tours through the night markets of Taipei.',
    category: FOOD,
    country: 'TW',
    likeCount: 2,
    viewCount: 23,
  }),
];
