import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/shared/ui/themed-text';
import { Spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/use-theme';

const ICONS: Record<string, SymbolViewProps['name']> = {
  index: { ios: 'house', android: 'home', web: 'home' },
  feed: { ios: 'bubble.left.and.bubble.right', android: 'forum', web: 'forum' },
  collabs: { ios: 'plus', android: 'add', web: 'add' },
  brands: { ios: 'square.grid.2x2', android: 'grid_view', web: 'grid_view' },
  me: { ios: 'person', android: 'person', web: 'person' },
};

// 가운데 탭은 PWA 처럼 위로 튀어나온 원형 버튼으로 그린다.
const CENTER_ROUTE = 'collabs';

export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.bar,
        {
          paddingBottom: insets.bottom + Spacing.one,
          backgroundColor: theme.background,
          borderTopColor: theme.border,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const label = descriptors[route.key].options.title ?? route.name;
        const color = focused ? theme.primary : theme.textSecondary;
        const isCenter = route.name === CENTER_ROUTE;

        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={label}
            onPress={onPress}
            style={styles.tab}
          >
            {isCenter ? (
              <View style={[styles.centerButton, { backgroundColor: theme.primary }]}>
                <SymbolView name={ICONS[route.name]} size={28} tintColor="#ffffff" />
              </View>
            ) : (
              <SymbolView name={ICONS[route.name]} size={24} tintColor={color} />
            )}
            <ThemedText style={[styles.label, { color }]}>{label}</ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.two,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.half,
  },
  centerButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginTop: -28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
  },
});
