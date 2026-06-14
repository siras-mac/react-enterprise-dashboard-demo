import type { Agent, DashboardSummary } from '@/types';

const REGIONS = ['Central', 'North', 'Northeast', 'South'];
const NAMES = [
  'Somchai Wattana', 'Nicha Phromchai', 'Anan Srisuk', 'Ploy Kittikun', 'Krit Mongkol',
  'Suda Chaiyo', 'Patcharin Sukniran', 'Veerbut Thongdee', 'Maliwan Boonmee', 'Decha Ratana',
  'Kanya Pinij', 'Worawut Sangsuk', 'Pimchanok Lertsiri', 'Natthapong Wong',
];

export const agents: Agent[] = NAMES.map((name, i) => ({
  id: `agt-${i + 1}`,
  code: `AG-${String(i + 1).padStart(3, '0')}`,
  name,
  region: REGIONS[i % REGIONS.length],
  status: i % 5 === 0 ? 'Inactive' : 'Active',
  policiesSold: 20 + ((i * 37) % 180),
  premiumYtd: 250_000 + ((i * 91_300) % 3_500_000),
}));

export const summary: DashboardSummary = {
  kpis: [
    { label: 'Premium written', value: '฿24.8M', delta: 12.4 },
    { label: 'Active policies', value: '3,142', delta: 4.1 },
    { label: 'Active agents', value: '128', delta: 2.0 },
    { label: 'Avg. premium', value: '฿7,890', delta: -1.3 },
  ],
  sales: [
    { month: 'Jan', premium: 3_200_000, policies: 410 },
    { month: 'Feb', premium: 3_650_000, policies: 455 },
    { month: 'Mar', premium: 4_100_000, policies: 498 },
    { month: 'Apr', premium: 3_980_000, policies: 472 },
    { month: 'May', premium: 4_520_000, policies: 540 },
    { month: 'Jun', premium: 5_350_000, policies: 612 },
  ],
  products: [
    { product: 'Motor', value: 1280 },
    { product: 'Health', value: 940 },
    { product: 'Travel', value: 410 },
    { product: 'Property', value: 512 },
  ],
};
