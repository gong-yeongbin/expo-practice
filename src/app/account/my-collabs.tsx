import { Link } from 'expo-router';
import { Stack } from 'expo-router/stack';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';

// 신청 흐름이 아직 없어서 신청한 협업이 없는 빈 상태만 보여준다.
export default function MyCollabsScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ headerShown: true, title: 'My Collabs' }} />
      <ThemedText style={styles.message}>
        Exclusive Collaborations for Free Products & Services
      </ThemedText>
      <Link
        href="/collabs"
        style={[styles.button, { backgroundColor: theme.primary }]}
        accessibilityRole="button"
      >
        <ThemedText type="smallBold" style={styles.buttonText}>
          Browse Collabs
        </ThemedText>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  message: {
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 26,
    fontWeight: 700,
  },
  button: {
    borderRadius: 24,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  buttonText: {
    color: '#ffffff',
  },
});
