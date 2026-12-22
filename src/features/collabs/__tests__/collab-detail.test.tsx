import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import CollabsScreen from '@/app/(tabs)/collabs';
import CollabDetailScreen from '@/app/collabs/[slug]';
import { MOCK_COLLABS } from '@/features/collabs/mock-data';
import { createQueryWrapper } from '@/shared/test/query-wrapper';

const ROUTES = {
  '(tabs)/collabs': CollabsScreen,
  'collabs/[slug]': CollabDetailScreen,
};

const clinic = MOCK_COLLABS.find((c) => c.slug === 'skin-booster-treatment-at-clear-clinic')!;
const closed = MOCK_COLLABS.find((c) => c.tracking_status === 'Application Closed')!;

test('목록에서 카드를 누르면 상세 화면으로 이동한다', async () => {
  await renderRouter(ROUTES, { initialUrl: '/collabs', wrapper: createQueryWrapper() });

  await fireEvent.press(await screen.findByRole('link', { name: clinic.title }));

  expect(screen).toHavePathname(`/collabs/${clinic.slug}`);
  expect(await screen.findByText('About this Collab')).toBeTruthy();
});

test('상세 화면에 보상, 조건, 장소, 예약 가능 시간을 보여준다', async () => {
  await renderRouter(ROUTES, {
    initialUrl: `/collabs/${clinic.slug}`,
    wrapper: createQueryWrapper(),
  });

  expect(await screen.findByText(clinic.title)).toBeTruthy();
  expect(screen.getByText('Skin booster treatment')).toBeTruthy();
  expect(screen.getByText('Instagram, TikTok')).toBeTruthy();
  expect(screen.getByText('Minimum 10,000 followers required')).toBeTruthy();
  expect(screen.getByText(clinic.address_place_name!)).toBeTruthy();
  // 월~금 5일이 같은 시간대다.
  expect(screen.getAllByText('10:00 – 13:00, 14:00 – 19:00')).toHaveLength(5);
  expect(screen.getByText('10:00 – 15:00')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Apply now' })).toBeTruthy();
});

test('모집이 끝난 협업은 신청 버튼을 비활성화한다', async () => {
  await renderRouter(ROUTES, {
    initialUrl: `/collabs/${closed.slug}`,
    wrapper: createQueryWrapper(),
  });

  expect(await screen.findByRole('button', { name: 'Applications closed' })).toBeDisabled();
});

test('없는 slug 는 안내 문구를 보여준다', async () => {
  await renderRouter(ROUTES, {
    initialUrl: '/collabs/no-such-collab',
    wrapper: createQueryWrapper(),
  });

  expect(await screen.findByText('Collab not found')).toBeTruthy();
});
