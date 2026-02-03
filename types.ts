
export interface CampaignData {
  id: number;
  campaignName: string;
  groupName: string;
  status: 'enabled' | 'disabled' | 'unopened';
  department: string;
  marketingOwner: string;
  reportPeriod: string;
  reportScope: string;
  negativeKeywords: number | '-';
  // Metrics
  acos: number;
  acosChange: number;
  cpc: number;
  cpcChange: number;
  ctr: number;
  ctrChange: number;
  cvr: number;
  cvrChange: number;
  spend: number;
  spendChange: number;
  impressions: number;
  impressionsChange: number;
  clicks: number;
  clicksChange: number;
  sales: number;
  salesChange: number;
}

export interface SummaryStats {
  naturalWeekCount: number;
  cumulativeNegativeWords: number;
  acosChangeRate: number;
  naturalAcos: number;
  cvrChangeRate: number;
  naturalCvr: number;
  salesChange: number;
  totalSales: number;
}
