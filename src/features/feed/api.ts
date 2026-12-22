import { MOCK_FEED } from '@/features/feed/mock-data';
import type { ActivityFeed, UserPost } from '@/features/feed/types';
import { MOCK_ME } from '@/features/profile/mock-data';
import { mockResponse } from '@/shared/api/mock-response';

// 목 서버에 저장된 사용자 글. 서버가 없으니 메모리에만 두고, 앱을 다시 켜면 비워진다.
let posts: UserPost[] = [];

// 실제 서비스의 GET /api/activity-feeds 자리
export function fetchActivities(): Promise<ActivityFeed[]> {
  return mockResponse(MOCK_FEED);
}

export function fetchPosts(): Promise<UserPost[]> {
  return mockResponse(posts);
}

// 서버가 로그인한 사용자를 작성자로 정한다고 보고, 작성자는 받지 않는다.
export function createPost(body: string): Promise<UserPost> {
  const createdAt = new Date();
  const post: UserPost = {
    id: `${createdAt.getTime()}-${posts.length}`,
    author: { username: MOCK_ME.username },
    body,
    createdAt: createdAt.toISOString(),
  };
  posts = [post, ...posts];
  return mockResponse(post);
}

// 테스트끼리 쓴 글이 섞이지 않게 비운다.
export function resetMockPosts() {
  posts = [];
}
