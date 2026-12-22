import { useLocalSearchParams } from 'expo-router';
import { Stack } from 'expo-router/stack';

import { CollabDetail } from '@/features/collabs/components/collab-detail';
import { PlaceholderScreen } from '@/shared/ui/placeholder-screen';
import { findCollab } from '@/features/collabs/mock-data';

export default function CollabDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const collab = findCollab(slug);

  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: '', headerBackTitle: 'Collabs' }} />
      {collab ? (
        <CollabDetail collab={collab} now={new Date()} />
      ) : (
        <PlaceholderScreen title="Collab not found" />
      )}
    </>
  );
}
