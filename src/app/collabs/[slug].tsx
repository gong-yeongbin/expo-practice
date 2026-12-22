import { useLocalSearchParams } from 'expo-router';
import { Stack } from 'expo-router/stack';

import { CollabDetail } from '@/components/collab-detail';
import { PlaceholderScreen } from '@/components/placeholder-screen';
import { findCollab } from '@/data/collabs';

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
