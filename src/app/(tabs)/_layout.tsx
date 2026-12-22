import { Tabs } from 'expo-router/js-tabs';

import { AppHeader } from '@/shared/layout/app-header';
import { TabBar } from '@/shared/layout/tab-bar';

export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ header: () => <AppHeader /> }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="feed" options={{ title: 'Feed' }} />
      <Tabs.Screen name="collabs" options={{ title: 'Collabs' }} />
      <Tabs.Screen name="brands" options={{ title: 'Brands' }} />
      <Tabs.Screen name="me" options={{ title: 'Me' }} />
    </Tabs>
  );
}
