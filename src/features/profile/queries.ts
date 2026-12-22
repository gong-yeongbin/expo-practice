import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { fetchMe, fetchProfile, saveProfile } from '@/features/profile/api';

export const profileKeys = {
  me: ['me'] as const,
  profile: ['me', 'profile'] as const,
};

export function useMe() {
  return useQuery({ queryKey: profileKeys.me, queryFn: fetchMe });
}

export function useCreatorProfile() {
  return useQuery({ queryKey: profileKeys.profile, queryFn: fetchProfile });
}

export function useSaveProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveProfile,
    // 서버가 돌려준 저장 결과로 캐시를 바로 바꿔 Me 화면에도 반영한다.
    onSuccess: (saved) => queryClient.setQueryData(profileKeys.profile, saved),
  });
}
