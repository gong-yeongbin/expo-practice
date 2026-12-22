import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

// 테스트마다 캐시가 비어 있는 새 QueryClient 를 쓴다.
// 실패를 다시 시도하지 않고, 캐시 정리 타이머가 테스트 뒤에 남지 않게 한다.
export function createQueryWrapper() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } },
  });
  return function QueryWrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  };
}
