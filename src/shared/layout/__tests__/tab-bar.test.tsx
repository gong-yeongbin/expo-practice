import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { Text } from 'react-native';

import TabLayout from '@/app/(tabs)/_layout';

const TABS = ['Home', 'Feed', 'Collabs', 'Brands', 'Me'];

async function renderTabs() {
  await renderRouter(
    {
      '(tabs)/_layout': TabLayout,
      '(tabs)/index': () => <Text>home screen</Text>,
      '(tabs)/feed': () => <Text>feed screen</Text>,
      '(tabs)/collabs': () => <Text>collabs screen</Text>,
      '(tabs)/brands': () => <Text>brands screen</Text>,
      '(tabs)/me': () => <Text>me screen</Text>,
    },
    { initialUrl: '/' },
  );
}

test('하단 탭 5개를 순서대로 보여준다', async () => {
  await renderTabs();

  const labels = screen.getAllByRole('tab').map((tab) => tab.props.accessibilityLabel);
  expect(labels).toEqual(TABS);
});

test('탭을 누르면 해당 화면으로 이동하고 선택 상태가 바뀐다', async () => {
  await renderTabs();
  expect(screen.getByText('home screen')).toBeTruthy();

  await fireEvent.press(screen.getByRole('tab', { name: 'Feed' }));

  expect(screen.getByText('feed screen')).toBeTruthy();
  expect(screen.getByRole('tab', { name: 'Feed' })).toHaveProp('accessibilityState', {
    selected: true,
  });
  expect(screen.getByRole('tab', { name: 'Home' })).toHaveProp('accessibilityState', {
    selected: false,
  });
});
