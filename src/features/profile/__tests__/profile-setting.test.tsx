import { act, fireEvent, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import { Stack } from 'expo-router/stack';
import { renderRouter } from 'expo-router/testing-library';

import ProfileSettingScreen from '@/app/account/profile-setting';
import MeScreen from '@/app/(tabs)/me';
import { ProfileProvider } from '@/features/profile/context';

function Wrapper({ children }: { children: React.ReactNode }) {
  return <ProfileProvider>{children}</ProfileProvider>;
}

// 완성률은 체크리스트 비중(10%, 30% ...)과 글자가 겹치므로 진행 바의 값으로 확인한다.
const expectPercent = (now: number) =>
  expect(screen.getByRole('progressbar')).toHaveAccessibilityValue({ now });

const renderApp = (initialUrl: string) =>
  renderRouter(
    {
      _layout: () => (
        <Wrapper>
          <Stack />
        </Wrapper>
      ),
      me: MeScreen,
      'account/profile-setting': ProfileSettingScreen,
    },
    { initialUrl },
  );

test('입력하면 완성률이 바로 오르고, Save 전에는 Reset 으로 되돌릴 수 있다', async () => {
  await renderApp('/account/profile-setting');
  expectPercent(0);
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();

  await fireEvent.changeText(screen.getByLabelText('Intro'), 'Seoul food creator');
  expectPercent(10);
  expect(screen.getByText('18 / 500')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();

  await fireEvent.press(screen.getByRole('button', { name: 'Reset' }));
  expectPercent(0);
  expect(screen.getByLabelText('Intro')).toHaveDisplayValue('');
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
});

test('기본 정보를 모두 고르면 30% 가 되고, 같은 칩을 다시 누르면 선택이 풀린다', async () => {
  await renderApp('/account/profile-setting');

  // 국적·거주국 칩 줄에 같은 나라가 두 번 나온다: [0] 국적, [1] 거주국
  await fireEvent.press(screen.getAllByRole('checkbox', { name: 'Korea' })[0]);
  await fireEvent.press(screen.getAllByRole('checkbox', { name: 'Japan' })[1]);
  await fireEvent.press(screen.getByRole('checkbox', { name: 'English' }));
  expectPercent(30);

  await fireEvent.press(screen.getAllByRole('checkbox', { name: 'Korea' })[0]);
  expect(screen.getAllByRole('checkbox', { name: 'Korea' })[0]).not.toBeChecked();
  expectPercent(0);
});

test('목록 입력은 Add 로 더하고 × 로 지운다', async () => {
  await renderApp('/account/profile-setting');

  await fireEvent.changeText(screen.getByLabelText('highlight link'), 'https://example.com/reel');
  await fireEvent.press(screen.getByRole('button', { name: 'Add highlight link' }));
  expect(screen.getByText('https://example.com/reel')).toBeTruthy();
  expectPercent(15);

  await fireEvent.press(screen.getByRole('button', { name: 'Remove https://example.com/reel' }));
  expect(screen.queryByText('https://example.com/reel')).toBeNull();
  expectPercent(0);
});

test('Save 하면 Me 화면의 완성률에 반영되고, 핸들 앞 @ 는 떼고 저장한다', async () => {
  await renderApp('/me');
  expectPercent(0);

  await fireEvent.press(screen.getByText('Edit my Exprivé Profile'));
  expect(screen).toHavePathname('/account/profile-setting');

  await fireEvent.changeText(screen.getByLabelText('Instagram handle'), '@seoul.eats');
  await fireEvent.press(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByLabelText('Instagram handle')).toHaveDisplayValue('seoul.eats');
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();

  await act(async () => {
    router.back();
  });
  expect(screen).toHavePathname('/me');
  expectPercent(20);
});
