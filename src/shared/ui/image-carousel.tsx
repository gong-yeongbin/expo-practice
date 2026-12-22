import { Image } from 'expo-image';
import { useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';
import type { StrapiImage } from '@/features/collabs/types';

// 가로로 넘기는 이미지 캐러셀. 첫 이미지 비율로 높이를 정한다.
export function ImageCarousel({ images, label }: { images: StrapiImage[]; label: string }) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return null;
  }

  const height = (width * images[0].height) / images[0].width;

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return (
    <View>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {images.map((image, i) => (
          <Image
            key={image.url}
            source={image.url}
            style={{ width, height }}
            contentFit="cover"
            accessibilityLabel={`${label} ${i + 1}/${images.length}`}
          />
        ))}
      </ScrollView>
      {images.length > 1 && (
        <View style={styles.dots}>
          {images.map((image, i) => (
            <View
              key={image.url}
              style={[
                styles.dot,
                { backgroundColor: i === index ? theme.primary : theme.backgroundSelected },
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.two,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
