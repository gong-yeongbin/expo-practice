import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { POST_MAX_LENGTH } from '@/features/feed/utils';

type PostComposerProps = {
  username: string;
  onPost: (body: string) => void;
};

export function PostComposer({ username, onPost }: PostComposerProps) {
  const theme = useTheme();
  const [body, setBody] = useState('');
  const canPost = body.trim().length > 0;

  const submit = () => {
    if (!canPost) return;
    onPost(body.trim());
    setBody('');
  };

  return (
    <View style={[styles.card, { borderColor: theme.border }]}>
      <View style={[styles.avatar, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="smallBold">{username[0].toUpperCase()}</ThemedText>
      </View>
      <View style={styles.content}>
        <TextInput
          value={body}
          onChangeText={setBody}
          placeholder="Share something with the community..."
          placeholderTextColor={theme.textSecondary}
          accessibilityLabel="Write a post"
          multiline
          maxLength={POST_MAX_LENGTH}
          style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        />
        <View style={styles.footer}>
          <ThemedText style={[styles.counter, { color: theme.primary }]}>
            {body.length} / {POST_MAX_LENGTH}
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Post"
            disabled={!canPost}
            onPress={submit}
            style={[
              styles.postButton,
              { backgroundColor: canPost ? theme.primary : theme.backgroundSelected },
            ]}
          >
            <ThemedText
              type="smallBold"
              style={{ color: canPost ? '#ffffff' : theme.textSecondary }}
            >
              Post
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: Spacing.two,
    borderWidth: 1,
    borderRadius: 16,
    padding: Spacing.three,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: Spacing.two,
  },
  input: {
    minHeight: 72,
    borderWidth: 1,
    borderRadius: 8,
    padding: Spacing.two,
    fontSize: 15,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counter: {
    fontSize: 12,
    lineHeight: 16,
  },
  postButton: {
    borderRadius: 20,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
});
