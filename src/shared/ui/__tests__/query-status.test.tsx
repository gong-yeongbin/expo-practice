import { useQuery } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { createQueryWrapper } from '@/shared/test/query-wrapper';
import { QueryStatus } from '@/shared/ui/query-status';

function Greeting({ fetchName }: { fetchName: () => Promise<string> }) {
  const query = useQuery({ queryKey: ['name'], queryFn: fetchName });
  return <QueryStatus query={query}>{(name) => <Text>Hello {name}</Text>}</QueryStatus>;
}

test('응답 전에는 로딩, 응답이 오면 내용을 보여준다', async () => {
  await render(<Greeting fetchName={async () => 'Mina'} />, { wrapper: createQueryWrapper() });

  expect(screen.getByLabelText('Loading')).toBeTruthy();
  expect(await screen.findByText('Hello Mina')).toBeTruthy();
  expect(screen.queryByLabelText('Loading')).toBeNull();
});

test('실패하면 Try again 을 보여주고, 누르면 다시 요청한다', async () => {
  const fetchName = jest
    .fn<Promise<string>, []>()
    .mockRejectedValueOnce(new Error('network'))
    .mockResolvedValueOnce('Mina');
  await render(<Greeting fetchName={fetchName} />, { wrapper: createQueryWrapper() });

  await fireEvent.press(await screen.findByRole('button', { name: 'Try again' }));

  expect(await screen.findByText('Hello Mina')).toBeTruthy();
  expect(fetchName).toHaveBeenCalledTimes(2);
});
