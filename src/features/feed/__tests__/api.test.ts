import { createPost, fetchPosts, resetMockPosts } from '@/features/feed/api';
import { MOCK_ME } from '@/features/profile/mock-data';

beforeEach(resetMockPosts);

test('쓴 글은 로그인한 사용자 이름으로 저장되고, 최신 글이 앞에 온다', async () => {
  await createPost('first');
  await createPost('second');

  const posts = await fetchPosts();

  expect(posts.map((post) => post.body)).toEqual(['second', 'first']);
  expect(posts[0].author.username).toBe(MOCK_ME.username);
  expect(new Set(posts.map((post) => post.id)).size).toBe(2);
});
