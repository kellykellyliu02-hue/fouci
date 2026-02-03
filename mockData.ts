
import { CampaignData, SummaryStats } from './types';

export const mockSummary: SummaryStats = {
  naturalWeekCount: 2047,
  cumulativeNegativeWords: 11849,
  acosChangeRate: 3.56,
  naturalAcos: 25.70,
  cvrChangeRate: 12.45,
  naturalCvr: 14.50,
  salesChange: -3147,
  totalSales: 12241
};

const departments = [
  'Saodimallsu&COUTGO品牌事业部',
  'TANKANEO品牌事业部',
  'Haloumoning&Yousify品牌事业部',
  'FISOEW品牌事业部',
  'RUNCATI&WENRINE品牌事业部',
  'CICY BELL品牌事业部',
  'Aoysky品牌事业部'
];

export const mockCampaigns: CampaignData[] = Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  campaignName: `PROJECT-A-ASIN-B08${100 + i}`,
  groupName: `GP-001-手动-leinen-广告-${i}`,
  status: i < 5 ? 'unopened' : 'enabled',
  department: departments[i % departments.length],
  marketingOwner: i < 8 ? '李心成' : ['张伟', '王芳', '赵强', '陈静', '孙悦'][i % 5],
  reportPeriod: '2026-05',
  reportScope: '20260119 - 20260125',
  negativeKeywords: i % 4 === 0 ? 5 : '-',
  acos: 15 + Math.random() * 15,
  acosChange: (Math.random() - 0.4) * 20,
  cpc: 0.5 + Math.random() * 1.5,
  cpcChange: (Math.random() - 0.5) * 10,
  ctr: Math.random() * 1.5,
  ctrChange: (Math.random() - 0.5) * 0.5,
  cvr: 8 + Math.random() * 10,
  cvrChange: (Math.random() - 0.3) * 15,
  spend: 100 + Math.random() * 900,
  spendChange: (Math.random() - 0.5) * 200,
  impressions: 10000 + Math.random() * 50000,
  impressionsChange: (Math.random() - 0.5) * 15,
  clicks: 100 + Math.random() * 1000,
  clicksChange: (Math.random() - 0.5) * 10,
  sales: 500 + Math.random() * 2000,
  salesChange: (Math.random() - 0.6) * 50
}));
