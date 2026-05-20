export type ActiveView =
  | 'overview'
  | 'campaigns'
  | 'attribution'
  | 'ai-insights'
  | 'budget-allocation'
  | 'audience'
  | 'creative'
  | 'roas-heatmap'
  | 'funnel'
  | 'real-time'
  | 'reports'
  | 'team'
  | 'alerts'
  | 'integrations'
  | 'billing'
  | 'settings'
  | 'agency'
  | 'white-label'
  | 'ai-forecasting'
  | 'conversion-tracking'
  | 'predictive'
  | 'traffic'
  | 'revenue'
  | 'live-stream'
  | 'command-center'
  | 'mobile-preview'
  | 'dark-light'
  | 'notifications'
  | 'api-simulation'
  | 'account-switching';

export interface AdCampaign {
  id: string;
  name: string;
  platform: 'meta' | 'google' | 'tiktok' | 'linkedin' | 'pinterest' | 'taboola' | 'outbrain';
  status: 'active' | 'paused';
  spend: number;
  revenue: number;
  clicks: number;
  impressions: number;
  roas: number;
  ctr: number;
  cpc: number;
  conversions: number;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  impact: string;
  difficulty: 'low' | 'medium' | 'high';
  platform: 'meta' | 'google' | 'tiktok' | 'general';
  applied: boolean;
}

export interface MetricAlert {
  id: string;
  metric: string;
  operator: 'greater_than' | 'less_than';
  threshold: number;
  currentValue: number;
  status: 'triggered' | 'resolved' | 'active';
  channel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Agency Admin' | 'Media Buyer' | 'Client Viewer';
  active: boolean;
  avatar: string;
}

export interface LiveActivity {
  id: string;
  time: string;
  type: 'sale' | 'click' | 'sync' | 'alert';
  location: string;
  amount?: number;
  message: string;
  platform: string;
}

export interface Integration {
  id: string;
  name: string;
  icon: string;
  category: 'Advertising' | 'Analytics' | 'Commerce' | 'Financial';
  status: 'connected' | 'syncing' | 'disconnected';
  lastSync?: string;
  apiCallsToday: number;
}
