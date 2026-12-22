import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import { MAX_PHOTOS } from '@/features/profile/utils';

type PhotoPickerProps = {
  photos: string[];
  onChange: (photos: string[]) => void;
};

export function PhotoPicker({ photos, onChange }: PhotoPickerProps) {
  const theme = useTheme();
  const remaining = MAX_PHOTOS - photos.length;

  const pick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: remaining,
      quality: 0.8,
    });
    if (result.canceled) return;
    const uris = result.assets.map((asset) => asset.uri).filter((uri) => !photos.includes(uri));
    onChange([...photos, ...uris].slice(0, MAX_PHOTOS));
  };

  return (
    <View style={styles.grid}>
      {photos.map((uri, index) => (
        <View key={uri}>
          <Image source={uri} style={styles.photo} contentFit="cover" />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Remove photo ${index + 1}`}
            onPress={() => onChange(photos.filter((p) => p !== uri))}
            style={styles.remove}
          >
            <ThemedText type="smallBold" style={styles.removeText}>
              ×
            </ThemedText>
          </Pressable>
        </View>
      ))}
      {remaining > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add photos"
          onPress={pick}
          style={[styles.photo, styles.add, { borderColor: theme.border }]}
        >
          <ThemedText style={styles.plus} themeColor="textSecondary">
            +
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

const PHOTO_SIZE = 96;

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  photo: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: 8,
  },
  add: {
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    fontSize: 28,
    lineHeight: 32,
  },
  remove: {
    position: 'absolute',
    top: Spacing.one,
    right: Spacing.one,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: '#ffffff',
    lineHeight: 18,
  },
});
