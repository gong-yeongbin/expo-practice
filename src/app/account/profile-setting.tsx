import { Stack } from 'expo-router/stack';
import { useState } from 'react';

import { ProfileForm } from '@/features/profile/components/profile-form';
import { useCreatorProfile, useSaveProfile } from '@/features/profile/queries';
import type { CreatorProfile } from '@/features/profile/types';
import { normalizeHandle } from '@/features/profile/utils';
import { QueryStatus } from '@/shared/ui/query-status';

export default function ProfileSettingScreen() {
  const profile = useCreatorProfile();

  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: 'My Profile Setting' }} />
      {/* 저장된 프로필을 받아온 뒤에 폼을 만들어야 입력값의 처음 값이 맞는다. */}
      <QueryStatus query={profile}>{(saved) => <ProfileEditor saved={saved} />}</QueryStatus>
    </>
  );
}

function ProfileEditor({ saved }: { saved: CreatorProfile }) {
  // 저장 전까지의 입력값. Save 를 눌러야 서버에 저장되고 Me 화면에 반영된다.
  const [draft, setDraft] = useState(saved);
  const saveProfile = useSaveProfile();

  const save = () => {
    const next = {
      ...draft,
      intro: draft.intro.trim(),
      socials: {
        instagram: normalizeHandle(draft.socials.instagram),
        tiktok: normalizeHandle(draft.socials.tiktok),
      },
    };
    saveProfile.mutate(next, { onSuccess: setDraft });
  };

  return (
    <ProfileForm
      saved={saved}
      draft={draft}
      onChange={setDraft}
      onSave={save}
      onReset={() => setDraft(saved)}
    />
  );
}
