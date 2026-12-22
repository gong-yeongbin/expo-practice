import { createContext, type ReactNode, use, useState } from 'react';

import { INITIAL_PROFILE } from '@/features/profile/mock-data';
import type { CreatorProfile } from '@/features/profile/types';

type ProfileContextValue = {
  profile: CreatorProfile;
  saveProfile: (profile: CreatorProfile) => void;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

// 저장된 프로필을 Me 화면과 프로필 설정 화면이 함께 쓴다. 서버 없이 메모리에만 둔다.
export function ProfileProvider({
  children,
  initialProfile = INITIAL_PROFILE,
}: {
  children: ReactNode;
  initialProfile?: CreatorProfile;
}) {
  const [profile, setProfile] = useState(initialProfile);
  return <ProfileContext value={{ profile, saveProfile: setProfile }}>{children}</ProfileContext>;
}

export function useProfile(): ProfileContextValue {
  const value = use(ProfileContext);
  if (!value) {
    throw new Error('useProfile must be used inside ProfileProvider');
  }
  return value;
}
