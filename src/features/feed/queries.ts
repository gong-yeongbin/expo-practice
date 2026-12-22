import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { createPost, fetchActivities, fetchPosts } from '@/features/feed/api';

export const feedKeys = {
  activities: ['feed', 'activities'] as const,
  posts: ['feed', 'posts'] as const,
};

export function useActivities() {
  return useQuery({ queryKey: feedKeys.activities, queryFn: fetchActivities });
}

export function usePosts() {
  return useQuery({ queryKey: feedKeys.posts, queryFn: fetchPosts });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPost,
    // 글 목록을 서버에서 다시 받아온다.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: feedKeys.posts }),
  });
}
