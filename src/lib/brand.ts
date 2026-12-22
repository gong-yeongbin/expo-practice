import type { DiscoveryBrand } from '@/types/brand';

export function hasActiveCollab(brand: DiscoveryBrand): boolean {
  return brand.brand_branches.some((branch) =>
    branch.collaborations.some((collab) => collab.tracking_status === 'Application Open'),
  );
}
