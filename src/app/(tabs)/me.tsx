import { type Href, Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ProgressBar } from '@/shared/ui/progress-bar';
import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { getCompletionPercent } from '@/features/profile/utils';
import { useCreatorProfile, useMe } from '@/features/profile/queries';
import { QueryStatus } from '@/shared/ui/query-status';

// PWA 메뉴 중 이 앱에서 만든 화면만 둔다.
const MENU: { label: string; href: Href }[] = [
  { label: 'My Profile Setting', href: '/account/profile-setting' },
  { label: 'My Collabs', href: '/account/my-collabs' },
];

export default function MeScreen() {
  const theme = useTheme();
  const me = useMe();
  const profile = useCreatorProfile();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.profileCard, { backgroundColor: theme.backgroundElement }]}>
        <QueryStatus query={me}>
          {({ username }) => (
            <View style={styles.identity}>
              <View style={[styles.avatar, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.avatarText}>{username[0].toUpperCase()}</ThemedText>
              </View>
              <View>
                <ThemedText style={styles.name}>{username}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  @{username}
                </ThemedText>
              </View>
            </View>
          )}
        </QueryStatus>

        <QueryStatus query={profile}>
          {(saved) => {
            const percent = getCompletionPercent(saved);
            return (
              <>
                <View style={styles.completionRow}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Complete your professional portfolio
                  </ThemedText>
                  <ThemedText type="smallBold" style={{ color: theme.primary }}>
                    {percent}%
                  </ThemedText>
                </View>
                <ProgressBar percent={percent} />
              </>
            );
          }}
        </QueryStatus>

        <Link href="/account/profile-setting" asChild>
          <Pressable
            accessibilityRole="button"
            style={StyleSheet.flatten([styles.profileButton, { borderColor: theme.primary }])}
          >
            <ThemedText type="smallBold">Edit my Exprivé Profile</ThemedText>
          </Pressable>
        </Link>
      </View>

      <View style={[styles.menu, { borderColor: theme.border }]}>
        {MENU.map((item, index) => (
          <Link key={item.label} href={item.href} asChild>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={item.label}
              style={StyleSheet.flatten([
                styles.menuItem,
                index > 0 && {
                  borderTopColor: theme.border,
                  borderTopWidth: StyleSheet.hairlineWidth,
                },
              ])}
            >
              <ThemedText>{item.label}</ThemedText>
              <SymbolView
                name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
                size={18}
                tintColor={theme.text}
              />
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  profileCard: {
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 700,
  },
  name: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 700,
  },
  completionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: -Spacing.two,
  },
  profileButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  menu: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
});
