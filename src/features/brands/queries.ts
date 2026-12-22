import { useQuery } from '@tanstack/react-query';

import { fetchBrands } from '@/features/brands/api';

export const brandKeys = {
  list: ['brands', 'list'] as const,
};

export function useBrands() {
  return useQuery({ queryKey: brandKeys.list, queryFn: fetchBrands });
}
