import { useQuery } from '@tanstack/react-query';

import { fetchCollab, fetchCollabs } from '@/features/collabs/api';

export const collabKeys = {
  list: ['collabs', 'list'] as const,
  detail: (slug: string) => ['collabs', 'detail', slug] as const,
};

export function useCollabs() {
  return useQuery({ queryKey: collabKeys.list, queryFn: fetchCollabs });
}

export function useCollab(slug: string) {
  return useQuery({ queryKey: collabKeys.detail(slug), queryFn: () => fetchCollab(slug) });
}
