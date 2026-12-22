import { useLocalSearchParams } from 'expo-router';
import { Stack } from 'expo-router/stack';

import { CollabDetail } from '@/features/collabs/components/collab-detail';
import { PlaceholderScreen } from '@/shared/ui/placeholder-screen';
import { useCollab } from '@/features/collabs/queries';
import { QueryStatus } from '@/shared/ui/query-status';

export default function CollabDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const query = useCollab(slug);

  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: '', headerBackTitle: 'Collabs' }} />
      <QueryStatus query={query}>
        {(collab) =>
          collab ? (
            <CollabDetail collab={collab} now={new Date()} />
          ) : (
            <PlaceholderScreen title="Collab not found" />
          )
        }
      </QueryStatus>
    </>
  );
}
