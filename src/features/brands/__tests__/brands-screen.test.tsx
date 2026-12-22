import { fireEvent, render, screen } from '@testing-library/react-native';

import BrandsScreen from '@/app/(tabs)/brands';

// 브랜드 이름으로 목록에 있는지 확인한다.
const shown = (name: string) => screen.queryByText(name) !== null;

test('검색어를 입력하면 맞는 브랜드만 남는다', async () => {
  await render(<BrandsScreen />);
  expect(shown('Clear Clinic')).toBe(true);
  expect(shown('Sutbul House')).toBe(true);

  await fireEvent.changeText(screen.getByLabelText('Search brands'), 'clinic');

  expect(shown('Clear Clinic')).toBe(true);
  expect(shown('Sutbul House')).toBe(false);
});

test('Active collab 을 체크하면 모집 중인 협업이 없는 브랜드가 빠진다', async () => {
  await render(<BrandsScreen />);
  expect(shown('Glow Ritual')).toBe(true);

  await fireEvent.press(screen.getByRole('checkbox', { name: 'Active collab' }));

  expect(screen.getByRole('checkbox', { name: 'Active collab' })).toBeChecked();
  expect(shown('Glow Ritual')).toBe(false);
  expect(shown('Clear Clinic')).toBe(true);
});

test('국가 칩을 누르면 그 나라 브랜드만 보이고, 결과가 없으면 안내 문구를 보여준다', async () => {
  await render(<BrandsScreen />);

  await fireEvent.press(screen.getByRole('button', { name: 'Japan' }));
  expect(shown('Sakura Onsen Ryokan')).toBe(true);
  expect(shown('Clear Clinic')).toBe(false);

  await fireEvent.changeText(screen.getByLabelText('Search brands'), 'no such brand');
  expect(screen.getByText('No brands match your filters.')).toBeTruthy();
});
