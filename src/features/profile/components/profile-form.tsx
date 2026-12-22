import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ListInput } from '@/shared/ui/list-input';
import { PhotoPicker } from '@/features/profile/components/photo-picker';
import { ProgressBar } from '@/shared/ui/progress-bar';
import { ThemedText } from '@/shared/ui/themed-text';
import { ToggleChips } from '@/shared/ui/toggle-chips';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { countryName, languageName } from '@/shared/lib/format';
import {
  getCompletionItems,
  getCompletionPercent,
  INTRO_MAX_LENGTH,
  isSameProfile,
} from '@/features/profile/utils';
import type { CreatorProfile } from '@/features/profile/types';

const COUNTRY_OPTIONS = ['KR', 'JP', 'TW', 'HK', 'SG'].map((code) => ({
  key: code,
  label: countryName(code),
}));
const LANGUAGE_OPTIONS = ['en', 'ko', 'ja', 'zh'].map((code) => ({
  key: code,
  label: languageName(code),
}));

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  const theme = useTheme();
  return (
    <View style={[styles.section, { borderColor: theme.border }]}>
      <View>
        <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {description}
        </ThemedText>
      </View>
      {children}
    </View>
  );
}

function FieldLabel({ children }: { children: string }) {
  return <ThemedText type="smallBold">{children}</ThemedText>;
}

// 하나만 고르는 칩. 같은 칩을 다시 누르면 선택이 풀린다.
function SingleSelectChips({
  options,
  value,
  onChange,
}: {
  options: { key: string; label: string }[];
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  return (
    <ToggleChips
      options={options}
      selected={value ? [value] : []}
      onChange={(keys) => onChange(keys.find((key) => key !== value) ?? null)}
    />
  );
}

type ProfileFormProps = {
  saved: CreatorProfile;
  draft: CreatorProfile;
  onChange: (draft: CreatorProfile) => void;
  onSave: () => void;
  onReset: () => void;
};

export function ProfileForm({ saved, draft, onChange, onSave, onReset }: ProfileFormProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const dirty = !isSameProfile(saved, draft);
  const percent = getCompletionPercent(draft);

  const set = <K extends keyof CreatorProfile>(key: K, value: CreatorProfile[K]) =>
    onChange({ ...draft, [key]: value });

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ThemedText type="small" themeColor="textSecondary">
          Finish your profile to unlock collabs on Exprivé!
        </ThemedText>

        <View style={[styles.section, { borderColor: theme.border }]}>
          <View style={styles.completionHeader}>
            <ThemedText style={styles.sectionTitle}>
              Complete your professional portfolio
            </ThemedText>
            <ThemedText style={[styles.percent, { color: theme.primary }]}>{percent}%</ThemedText>
          </View>
          <ProgressBar percent={percent} />
          {getCompletionItems(draft).map((item) => (
            <View key={item.key} style={styles.checkRow}>
              <ThemedText
                type="small"
                style={{ color: item.done ? theme.primary : theme.textSecondary }}
              >
                {item.done ? '✓' : '○'} {item.label}
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {item.weight}%
              </ThemedText>
            </View>
          ))}
        </View>

        <FormSection title="Basic Information" description="Your public identity on Exprivé">
          <FieldLabel>Nationality (Passport Country)</FieldLabel>
          <SingleSelectChips
            options={COUNTRY_OPTIONS}
            value={draft.nationality}
            onChange={(value) => set('nationality', value)}
          />
          <FieldLabel>Current resident country *</FieldLabel>
          <SingleSelectChips
            options={COUNTRY_OPTIONS}
            value={draft.residentCountry}
            onChange={(value) => set('residentCountry', value)}
          />
          <FieldLabel>Language(s) you can speak *</FieldLabel>
          <ToggleChips
            options={LANGUAGE_OPTIONS}
            selected={draft.languages}
            onChange={(value) => set('languages', value)}
          />
        </FormSection>

        <FormSection
          title="Connect Your Socials"
          description="Connect your accounts so brands can verify your reach"
        >
          {(['instagram', 'tiktok'] as const).map((platform) => (
            <TextInput
              key={platform}
              value={draft.socials[platform]}
              onChangeText={(value) => set('socials', { ...draft.socials, [platform]: value })}
              placeholder={platform === 'instagram' ? 'Instagram @handle' : 'TikTok @handle'}
              placeholderTextColor={theme.textSecondary}
              accessibilityLabel={platform === 'instagram' ? 'Instagram handle' : 'TikTok handle'}
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />
          ))}
        </FormSection>

        <FormSection
          title="My Photos"
          description="Your professional shots - the first thing brands see"
        >
          <PhotoPicker photos={draft.photos} onChange={(value) => set('photos', value)} />
        </FormSection>

        <FormSection
          title="My highlights"
          description="Link your best videos, posts, and past brand collaborations"
        >
          <ListInput
            label="highlight link"
            placeholder="https://..."
            items={draft.highlights}
            onChange={(value) => set('highlights', value)}
          />
        </FormSection>

        <FormSection
          title="My intro for brands to read"
          description="A short pitch about you — your audience, niche, and style"
        >
          <TextInput
            value={draft.intro}
            onChangeText={(value) => set('intro', value)}
            placeholder="Tell brands who you are, who follows you, and what kind of collaborations you're looking for."
            placeholderTextColor={theme.textSecondary}
            accessibilityLabel="Intro"
            multiline
            maxLength={INTRO_MAX_LENGTH}
            style={[
              styles.input,
              styles.multiline,
              { color: theme.text, borderColor: theme.border },
            ]}
          />
          <ThemedText style={styles.counter} themeColor="textSecondary">
            {draft.intro.length} / {INTRO_MAX_LENGTH}
          </ThemedText>
        </FormSection>

        <FormSection
          title="Previous collaboration experiences"
          description="Industries and brands you've worked with before"
        >
          <ListInput
            label="collab experience"
            placeholder="e.g. Skincare brand campaign"
            items={draft.collabExperiences}
            onChange={(value) => set('collabExperiences', value)}
          />
        </FormSection>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: insets.bottom + Spacing.two,
            backgroundColor: theme.background,
            borderTopColor: theme.border,
          },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          disabled={!dirty}
          onPress={onReset}
          style={[styles.button, { borderColor: theme.border }]}
        >
          <ThemedText type="smallBold" themeColor={dirty ? 'text' : 'textSecondary'}>
            Reset
          </ThemedText>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={!dirty}
          onPress={onSave}
          style={[
            styles.button,
            styles.saveButton,
            { backgroundColor: dirty ? theme.primary : theme.backgroundSelected },
          ]}
        >
          <ThemedText type="smallBold" style={{ color: dirty ? '#ffffff' : theme.textSecondary }}>
            Save
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  section: {
    gap: Spacing.two,
    borderWidth: 1,
    borderRadius: 16,
    padding: Spacing.three,
  },
  sectionTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: 700,
  },
  completionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  percent: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: 700,
  },
  checkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.two,
    fontSize: 15,
  },
  multiline: {
    height: 120,
    paddingTop: Spacing.two,
    textAlignVertical: 'top',
  },
  counter: {
    alignSelf: 'flex-end',
    fontSize: 12,
    lineHeight: 16,
  },
  bottomBar: {
    flexDirection: 'row',
    gap: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: Spacing.three,
  },
  saveButton: {
    borderWidth: 0,
  },
});
