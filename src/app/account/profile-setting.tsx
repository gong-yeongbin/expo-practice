import { Stack } from 'expo-router/stack';
import { useState } from 'react';

import { ProfileForm } from '@/features/profile/components/profile-form';
import { normalizeHandle } from '@/features/profile/utils';
import { useProfile } from '@/features/profile/context';

export default function ProfileSettingScreen() {
  const { profile, saveProfile } = useProfile();
  // 저장 전까지의 입력값. Save 를 눌러야 Me 화면에 반영된다.
  const [draft, setDraft] = useState(profile);

  const save = () => {
    const next = {
      ...draft,
      intro: draft.intro.trim(),
      socials: {
        instagram: normalizeHandle(draft.socials.instagram),
        tiktok: normalizeHandle(draft.socials.tiktok),
      },
    };
    saveProfile(next);
    setDraft(next);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: 'My Profile Setting' }} />
      <ProfileForm
        saved={profile}
        draft={draft}
        onChange={setDraft}
        onSave={save}
        onReset={() => setDraft(profile)}
      />
    </>
  );
}
