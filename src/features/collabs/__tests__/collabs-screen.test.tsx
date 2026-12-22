import { fireEvent, render, screen } from '@testing-library/react-native';

import CollabsScreen from '@/app/(tabs)/collabs';
import { MOCK_COLLABS } from '@/features/collabs/mock-data';

const openCollabs = MOCK_COLLABS.filter((c) => c.tracking_status === 'Application Open');
const closedCollab = MOCK_COLLABS.find((c) => c.tracking_status === 'Application Closed')!;

test('처음에는 모집 중인 협업을 모두 보여준다', async () => {
  await render(<CollabsScreen />);

  expect(screen.getByText('Explore collabs')).toBeTruthy();
  expect(screen.getByText(openCollabs[0].title)).toBeTruthy();
  expect(screen.queryByText(closedCollab.title)).toBeNull();
});

test('Past 칩을 누르면 모집이 끝난 협업만 보여준다', async () => {
  await render(<CollabsScreen />);

  await fireEvent.press(screen.getByRole('button', { name: 'Past' }));

  expect(screen.getByText(closedCollab.title)).toBeTruthy();
  expect(screen.queryByText(openCollabs[0].title)).toBeNull();
  expect(screen.getByRole('button', { name: 'Past' })).toHaveProp('accessibilityState', {
    selected: true,
  });
});
