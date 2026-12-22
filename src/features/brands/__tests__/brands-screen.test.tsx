import { fireEvent, render, screen } from '@testing-library/react-native';

import BrandsScreen from '@/app/(tabs)/brands';
import { createQueryWrapper } from '@/shared/test/query-wrapper';

// 브랜드 이름으로 목록에 있는지 확인한다.
const shown = (name: string) => screen.queryByText(name) !== null;

// 목 API 응답을 받아 첫 브랜드가 보일 때까지 기다린다.
async function renderBrands() {
  await render(<BrandsScreen />, { wrapper: createQueryWrapper() });
  await screen.findByText('Clear Clinic');
}

test('검색어를 입력하면 맞는 브랜드만 남는다', async () => {
  await renderBrands();
  expect(shown('Clear Clinic')).toBe(true);
  expect(shown('Sutbul House')).toBe(true);

  await fireEvent.changeText(screen.getByLabelText('Search brands'), 'clinic');

  expect(shown('Clear Clinic')).toBe(true);
  expect(shown('Sutbul House')).toBe(false);
});

test('Active collab 을 체크하면 모집 중인 협업이 없는 브랜드가 빠진다', async () => {
  await renderBrands();
  expect(shown('Glow Ritual')).toBe(true);

  await fireEvent.press(screen.getByRole('checkbox', { name: 'Active collab' }));

  expect(screen.getByRole('checkbox', { name: 'Active collab' })).toBeChecked();
  expect(shown('Glow Ritual')).toBe(false);
  expect(shown('Clear Clinic')).toBe(true);
});

test('국가 칩을 누르면 그 나라 브랜드만 보이고, 결과가 없으면 안내 문구를 보여준다', async () => {
  await renderBrands();

  await fireEvent.press(screen.getByRole('button', { name: 'Japan' }));
  expect(shown('Sakura Onsen Ryokan')).toBe(true);
  expect(shown('Clear Clinic')).toBe(false);

  await fireEvent.changeText(screen.getByLabelText('Search brands'), 'no such brand');
  expect(screen.getByText('No brands match your filters.')).toBeTruthy();
});
