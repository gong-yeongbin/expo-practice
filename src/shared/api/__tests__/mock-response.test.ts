import { mockResponse } from '@/shared/api/mock-response';

test('복사본을 돌려줘서 받은 쪽이 바꿔도 원본은 그대로다', async () => {
  const source = { tags: ['a'] };

  const received = await mockResponse(source);
  received.tags.push('b');

  expect(received).toEqual({ tags: ['a', 'b'] });
  expect(source).toEqual({ tags: ['a'] });
});
