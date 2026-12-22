import { fireEvent, render, screen } from '@testing-library/react-native';

import FeedScreen from '@/app/(tabs)/feed';
import { resetMockPosts } from '@/features/feed/api';
import { MOCK_ME } from '@/features/profile/mock-data';
import { createQueryWrapper } from '@/shared/test/query-wrapper';

// 쓴 글이 다음 테스트로 넘어가지 않게 목 서버를 비운다.
beforeEach(resetMockPosts);

// 글쓰기 상자는 로그인한 사용자를 받아온 뒤에 나온다.
async function renderFeed() {
  await render(<FeedScreen />, { wrapper: createQueryWrapper() });
  return screen.findByLabelText('Write a post');
}

test('글을 쓰면 글자 수가 바뀌고, Post 를 누르면 맨 위에 글이 추가되고 입력창이 비워진다', async () => {
  const input = await renderFeed();

  expect(screen.getByText('0 / 280')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Post' })).toBeDisabled();

  await fireEvent.changeText(input, 'First day in Seoul!');
  expect(screen.getByText('19 / 280')).toBeTruthy();

  await fireEvent.press(screen.getByRole('button', { name: 'Post' }));

  expect(await screen.findByText('First day in Seoul!')).toBeTruthy();
  expect(screen.getByText(MOCK_ME.username)).toBeTruthy();
  expect(screen.getByText('0 / 280')).toBeTruthy();
  expect(input).toHaveDisplayValue('');
});

test('공백만 입력하면 Post 버튼이 비활성화된다', async () => {
  const input = await renderFeed();

  await fireEvent.changeText(input, '   ');

  expect(screen.getByRole('button', { name: 'Post' })).toBeDisabled();
});

test('활동 피드 항목도 함께 보여준다', async () => {
  await renderFeed();

  expect((await screen.findAllByText('NEW APPLICANT')).length).toBeGreaterThan(0);
  expect(screen.getByText('NEW BRAND')).toBeTruthy();
  expect(screen.getByText('NEW CREATOR')).toBeTruthy();
});
