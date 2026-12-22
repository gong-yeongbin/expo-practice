import { render, screen } from '@testing-library/react-native';

import { ThemedText } from '@/components/themed-text';

test('ThemedText renders its children', async () => {
  await render(<ThemedText type="title">Hello Expo</ThemedText>);

  expect(screen.getByText('Hello Expo')).toBeTruthy();
});
