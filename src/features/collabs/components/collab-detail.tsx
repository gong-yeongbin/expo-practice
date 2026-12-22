import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ImageCarousel } from '@/shared/ui/image-carousel';
import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import {
  formatMinFollowers,
  formatRewardValue,
  getStatusLabel,
  groupOpeningHours,
  platformName,
} from '@/features/collabs/utils';
import { countryName, formatCount } from '@/shared/lib/format';
import type { Collab } from '@/features/collabs/types';

function Section({ title, children }: { title: string; children: ReactNode }) {
  const theme = useTheme();
  return (
    <View style={[styles.section, { borderTopColor: theme.border }]}>
      <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
      {children}
    </View>
  );
}

function Pill({ children }: { children: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.pill, { borderColor: theme.border }]}>
      <ThemedText style={styles.caption}>{children}</ThemedText>
    </View>
  );
}

function LabelValue({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.labelValue}>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
      <ThemedText type="smallBold">{value}</ThemedText>
    </View>
  );
}

export function CollabDetail({ collab, now }: { collab: Collab; now: Date }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const brand = collab.brand_branch?.brand;
  const requirements = collab.content_submission_requirements;
  const criteria = collab.acceptance_criteria;
  const scheduling = collab.appointment_scheduling;
  const minFollowers = formatMinFollowers(criteria.min_followers);
  const status = getStatusLabel(collab, now);
  const closed = status === 'Closed';

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ImageCarousel images={collab.images} label={collab.title} />

        <View style={styles.body}>
          <ThemedText style={styles.title}>{collab.title}</ThemedText>

          <View style={styles.row}>
            <Pill>{collab.collaboration_category.name}</Pill>
            {collab.offered_rewards_type.map((type) => (
              <Pill key={type}>{type}</Pill>
            ))}
          </View>

          <View style={styles.stats}>
            <ThemedText type="small" themeColor="textSecondary">
              {formatCount(collab.viewCount)} views
            </ThemedText>
            <View style={styles.row}>
              <SymbolView
                name={{ ios: 'heart', android: 'favorite', web: 'favorite' }}
                size={16}
                tintColor={theme.textSecondary}
              />
              <ThemedText type="small" themeColor="textSecondary">
                {formatCount(collab.likeCount)}
              </ThemedText>
            </View>
          </View>

          <LabelValue label="Application Deadline" value={collab.submission_deadline} />

          {collab.rewards.length > 0 && (
            <Section title="Rewards">
              {collab.rewards.map((reward) => {
                const value = formatRewardValue(reward);
                return (
                  <View key={reward.name} style={styles.listGap}>
                    <LabelValue label="Name" value={reward.name} />
                    {value && <LabelValue label="Value" value={value} />}
                  </View>
                );
              })}
            </Section>
          )}

          <Section title="About this Collab">
            {collab.description.split('\n\n').map((paragraph) => (
              <ThemedText key={paragraph} type="small">
                {paragraph}
              </ThemedText>
            ))}
          </Section>

          {brand && (
            <Section title="Brand">
              <View style={styles.row}>
                {brand.logo && <Image source={brand.logo.url} style={styles.brandLogo} />}
                <View>
                  <ThemedText type="smallBold">{brand.name}</ThemedText>
                  <ThemedText style={styles.caption} themeColor="textSecondary">
                    {brand.brand_categories[0]?.name}
                  </ThemedText>
                </View>
              </View>
              <ThemedText type="small">{brand.description}</ThemedText>
            </Section>
          )}

          {criteria.location_countries.length > 0 && (
            <Section title="Eligible Locations">
              <View style={styles.row}>
                {criteria.location_countries.map((code) => (
                  <Pill key={code}>{countryName(code)}</Pill>
                ))}
              </View>
            </Section>
          )}

          <Section title="Content Requirements & Eligibility">
            <LabelValue
              label="Target Platforms"
              value={requirements.target_platforms.map(platformName).join(', ')}
            />
            {minFollowers && <LabelValue label="Eligibility" value={minFollowers} />}
            {requirements.submission_deadline_days !== null && (
              <LabelValue
                label="Posting deadline"
                value={`Within ${requirements.submission_deadline_days} days after your visit`}
              />
            )}
            <ThemedText type="smallBold">Guidelines</ThemedText>
            {requirements.guidelines.map((guideline) => (
              <ThemedText key={guideline.value} type="small">
                • {guideline.value}
              </ThemedText>
            ))}
            <ThemedText type="smallBold">Tags & Collaborators</ThemedText>
            <View style={styles.row}>
              {requirements.collaborator_tags.map((tag) => (
                <Pill key={tag.value}>{tag.value}</Pill>
              ))}
            </View>
            <ThemedText type="smallBold">Mandatory Hashtags</ThemedText>
            <View style={styles.row}>
              {requirements.hashtags.map((tag) => (
                <Pill key={tag.value}>{tag.value}</Pill>
              ))}
            </View>
          </Section>

          {collab.address_place_name && (
            <Section title="Collab Venue">
              <ThemedText type="smallBold">{collab.address_place_name}</ThemedText>
              {collab.address_kor && <ThemedText type="small">{collab.address_kor}</ThemedText>}
              {collab.address_eng && (
                <ThemedText type="small" themeColor="textSecondary">
                  {collab.address_eng}
                </ThemedText>
              )}
            </Section>
          )}

          {scheduling && (
            <Section title="Available Booking Window">
              <LabelValue
                label="Period"
                value={`${scheduling.available_start_date} – ${scheduling.available_end_date}`}
              />
              {groupOpeningHours(scheduling.opening_hours).map(({ day, ranges }) => (
                <View key={day} style={styles.hoursRow}>
                  <ThemedText type="smallBold" style={styles.day}>
                    {day}
                  </ThemedText>
                  <ThemedText type="small">{ranges.join(', ')}</ThemedText>
                </View>
              ))}
            </Section>
          )}
        </View>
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
        {/* 신청 흐름은 아직 없어서 버튼 모양만 둔다. */}
        <Pressable
          accessibilityRole="button"
          disabled={closed}
          style={[
            styles.applyButton,
            { backgroundColor: closed ? theme.backgroundSelected : theme.primary },
          ]}
        >
          <ThemedText type="smallBold" style={{ color: closed ? theme.textSecondary : '#ffffff' }}>
            {closed ? 'Applications closed' : 'Apply now'}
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
  scrollContent: {
    paddingBottom: Spacing.four,
  },
  body: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 700,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.one,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  pill: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
  labelValue: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  section: {
    gap: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.three,
  },
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: 700,
  },
  listGap: {
    gap: Spacing.one,
  },
  brandLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  hoursRow: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  day: {
    width: 36,
  },
  bottomBar: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
  },
  applyButton: {
    alignItems: 'center',
    borderRadius: 24,
    paddingVertical: Spacing.three,
  },
});
