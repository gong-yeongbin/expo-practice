import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { Text } from 'react-native';

import HomeScreen from '@/app/(tabs)/index';
import CollabDetailScreen from '@/app/collabs/[slug]';
import { MOCK_BRANDS } from '@/features/brands/mock-data';
import { MOCK_COLLABS } from '@/features/collabs/mock-data';
import { createQueryWrapper } from '@/shared/test/query-wrapper';

const ROUTES = {
  '(tabs)/index': HomeScreen,
  '(tabs)/feed': () => <Text>feed screen</Text>,
  'collabs/[slug]': CollabDetailScreen,
};

const firstOpen = MOCK_COLLABS.find((c) => c.tracking_status === 'Application Open')!;

test('For you, 커뮤니티, 브랜드 세 구역을 보여준다', async () => {
  await renderRouter(ROUTES, { initialUrl: '/', wrapper: createQueryWrapper() });

  expect(screen.getByText('For you')).toBeTruthy();
  expect(screen.getByText('Latest from the community')).toBeTruthy();
  expect(screen.getByText('Brands to like')).toBeTruthy();
  // 브랜드 이름은 협업 카드에도 나오므로 브랜드 카드에만 있는 설명으로 확인한다.
  expect(await screen.findByText(MOCK_BRANDS[0].description)).toBeTruthy();
});

test('For you 카드를 누르면 협업 상세로 이동한다', async () => {
  await renderRouter(ROUTES, { initialUrl: '/', wrapper: createQueryWrapper() });

  // 같은 협업이 피드 첨부 카드에도 나올 수 있어 첫 번째(For you) 것을 누른다.
  await fireEvent.press((await screen.findAllByRole('link', { name: firstOpen.title }))[0]);

  expect(screen).toHavePathname(`/collabs/${firstOpen.slug}`);
});

test('See all posts 를 누르면 피드 탭으로 이동한다', async () => {
  await renderRouter(ROUTES, { initialUrl: '/', wrapper: createQueryWrapper() });

  await fireEvent.press(screen.getByText('See all posts →'));

  expect(screen).toHavePathname('/feed');
});
