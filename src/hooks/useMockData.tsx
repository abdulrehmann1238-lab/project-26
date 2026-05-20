import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AdCampaign, AIInsight, MetricAlert, TeamMember, LiveActivity, Integration } from '../types/dashboard';

interface MockDataContextType {
  // Global States
  isDark: boolean;
  toggleTheme: () => void;
  workspace: string;
  setWorkspace: (w: string) => void;
  campaigns: AdCampaign[];
  insights: AIInsight[];
  alerts: MetricAlert[];
  activities: LiveActivity[];
  integrations: Integration[];
  team: TeamMember[];
  budgetSliders: Record<string, number>;
  setBudgetSliders: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  attributionWindow: string;
  setAttributionWindow: (w: string) => void;
  whiteLabel: { brandName: string; primaryColor: string; logoUrl: string; customDomain: string };
  setWhiteLabel: React.Dispatch<React.SetStateAction<{ brandName: string; primaryColor: string; logoUrl: string; customDomain: string }>>;
  pixelEvents: Array<{ id: string; name: string; status: 'active' | 'warning' | 'inactive'; volume24h: number; type: string }>;
  forecastSpendMultiplier: number;
  setForecastSpendMultiplier: (m: number) => void;
  isSyncingAll: boolean;
  syncAllCampaigns: () => void;
  
  // Actions
  toggleCampaignStatus: (id: string) => void;
  updateCampaignBudget: (id: string, newSpend: number) => void;
  applyInsight: (id: string) => void;
  connectIntegration: (id: string) => void;
  triggerLiveEvent: (name: string) => void;
  addAlert: (alert: Omit<MetricAlert, 'id' | 'currentValue' | 'status'>) => void;
  resolveAlert: (id: string) => void;
  
  // Computed Metrics
  blendedMetrics: {
    spend: number;
    revenue: number;
    roas: number;
    mer: number;
    ctr: number;
    cpc: number;
    conversions: number;
  };
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

const initialCampaigns: AdCampaign[] = [
  { id: 'c1', name: 'EU - Core Audience Retargeting', platform: 'meta', status: 'active', spend: 42500, revenue: 148750, clicks: 12450, impressions: 312000, roas: 3.5, ctr: 3.99, cpc: 3.41, conversions: 2150 },
  { id: 'c2', name: 'US - Lookalike Purchases 1-5%', platform: 'meta', status: 'active', spend: 89000, revenue: 284800, clicks: 28900, impressions: 850000, roas: 3.2, ctr: 3.4, cpc: 3.08, conversions: 3820 },
  { id: 'c3', name: 'Brand Search - Exact Match', platform: 'google', status: 'active', spend: 24000, revenue: 139200, clicks: 8200, impressions: 45000, roas: 5.8, ctr: 18.2, cpc: 2.93, conversions: 1950 },
  { id: 'c4', name: 'PMax - Generic Smart Shopping', platform: 'google', status: 'active', spend: 112000, revenue: 358400, clicks: 54100, impressions: 1200000, roas: 3.2, ctr: 4.5, cpc: 2.07, conversions: 4920 },
  { id: 'c5', name: 'TOFU - Aesthetic Spark Ads', platform: 'tiktok', status: 'active', spend: 65000, revenue: 143000, clicks: 81200, impressions: 2450000, roas: 2.2, ctr: 3.31, cpc: 0.8, conversions: 2310 },
  { id: 'c6', name: 'US - B2B Executive Target', platform: 'linkedin', status: 'active', spend: 35000, revenue: 49000, clicks: 2300, impressions: 88000, roas: 1.4, ctr: 2.61, cpc: 15.22, conversions: 180 },
  { id: 'c7', name: 'EU - Interior Design Pinners', platform: 'pinterest', status: 'active', spend: 18500, revenue: 51800, clicks: 14800, impressions: 560000, roas: 2.8, ctr: 2.64, cpc: 1.25, conversions: 620 },
  { id: 'c8', name: 'Dynamic Product Carousel', platform: 'taboola', status: 'paused', spend: 14000, revenue: 21000, clicks: 35000, impressions: 980000, roas: 1.5, ctr: 3.57, cpc: 0.4, conversions: 280 },
  { id: 'c9', name: 'Content Widget - Top Publishers', platform: 'outbrain', status: 'active', spend: 22000, revenue: 39600, clicks: 48900, impressions: 1500000, roas: 1.8, ctr: 3.26, cpc: 0.45, conversions: 510 },
];

const initialInsights: AIInsight[] = [
  { id: 'in1', title: 'Google Ads CBO Opportunity', description: 'Consolidating PMax targets into a single Campaign Budget Optimization structure will likely lower blended CPC by 12% based on previous cohort learnings.', impact: '+$14,200/mo', difficulty: 'low', platform: 'google', applied: false },
  { id: 'in2', title: 'TikTok Creative Fatigue Alert', description: '"Aesthetic Spark Ads" creative has seen a 28% drop in CTR over the last 48 hours. Recommend replacing active hooks with high-energy user-generated variations.', impact: 'Recover 0.6x ROAS', difficulty: 'medium', platform: 'tiktok', applied: false },
  { id: 'in3', title: 'Shopify Checkout Optimization', description: 'Shopify checkout abandonment spike detected on Pinterest traffic. Adding 1-click Express Checkout could recover an estimated 85 high-value purchases weekly.', impact: '+$8,900/mo', difficulty: 'low', platform: 'general', applied: false },
  { id: 'in4', title: 'Meta Bid Cap Strategy Switch', description: 'Meta Lookalike campaigns are bidding dynamically in highly competitive auctions. Switching to Cost Cap bidding is expected to stabilize CPA at $38.50.', impact: 'Reduce CPA by 18%', difficulty: 'high', platform: 'meta', applied: false }
];

const initialAlerts: MetricAlert[] = [
  { id: 'al1', metric: 'Cost Per Acquisition (CPA)', operator: 'greater_than', threshold: 45.0, currentValue: 48.9, status: 'triggered', channel: 'TikTok Ads' },
  { id: 'al2', metric: 'Return on Ad Spend (ROAS)', operator: 'less_than', threshold: 2.0, currentValue: 1.4, status: 'triggered', channel: 'LinkedIn Ads' },
  { id: 'al3', metric: 'Daily Budget Pace', operator: 'greater_than', threshold: 95.0, currentValue: 88.2, status: 'active', channel: 'Meta Ads' }
];

const initialIntegrations: Integration[] = [
  { id: 'int_meta', name: 'Meta Ads', icon: 'MetaIcon', category: 'Advertising', status: 'connected', lastSync: '12 mins ago', apiCallsToday: 2450 },
  { id: 'int_google', name: 'Google Ads', icon: 'GoogleIcon', category: 'Advertising', status: 'connected', lastSync: '8 mins ago', apiCallsToday: 3820 },
  { id: 'int_tiktok', name: 'TikTok Ads', icon: 'TikTokIcon', category: 'Advertising', status: 'connected', lastSync: '14 mins ago', apiCallsToday: 1840 },
  { id: 'int_shopify', name: 'Shopify Store', icon: 'ShopifyIcon', category: 'Commerce', status: 'connected', lastSync: '3 mins ago', apiCallsToday: 12500 },
  { id: 'int_stripe', name: 'Stripe Gateway', icon: 'StripeIcon', category: 'Financial', status: 'connected', lastSync: '3 mins ago', apiCallsToday: 8900 },
  { id: 'int_ga4', name: 'Google Analytics 4', icon: 'GA4Icon', category: 'Analytics', status: 'connected', lastSync: '5 mins ago', apiCallsToday: 4120 },
  { id: 'int_pinterest', name: 'Pinterest Ads', icon: 'PinterestIcon', category: 'Advertising', status: 'syncing', lastSync: 'Syncing...', apiCallsToday: 450 },
  { id: 'int_linkedin', name: 'LinkedIn Ads', icon: 'LinkedInIcon', category: 'Advertising', status: 'disconnected', apiCallsToday: 0 },
  { id: 'int_taboola', name: 'Taboola Widget', icon: 'TaboolaIcon', category: 'Advertising', status: 'disconnected', apiCallsToday: 0 },
];

const initialTeam: TeamMember[] = [
  { id: 't1', name: 'Adrian Sterling', email: 'adrian@aethergrowth.com', role: 'Owner', active: true, avatar: 'AS' },
  { id: 't2', name: 'Elene Vane', email: 'elene@aethergrowth.com', role: 'Agency Admin', active: true, avatar: 'EV' },
  { id: 't3', name: 'Marcus Kaelen', email: 'marcus@aethergrowth.com', role: 'Media Buyer', active: true, avatar: 'MK' },
  { id: 't4', name: 'Sofia Lauren', email: 'sofia.lauren@lvmhluxe.com', role: 'Client Viewer', active: false, avatar: 'SL' }
];

const initialActivities: LiveActivity[] = [
  { id: 'act1', time: '10:42:01', type: 'sale', location: 'Munich, Germany', amount: 189.0, message: 'New Purchase processed via Pinterest Ads', platform: 'pinterest' },
  { id: 'act2', time: '10:41:45', type: 'click', location: 'London, UK', message: 'Campaign link clicked: lookalike purchasers', platform: 'meta' },
  { id: 'act3', time: '10:41:20', type: 'sync', location: 'System Core', message: 'Google Ads API synchronization complete', platform: 'google' },
  { id: 'act4', time: '10:39:55', type: 'alert', location: 'LinkedIn Dashboard', message: 'LinkedIn Ads ROAS fell below target ratio threshold', platform: 'linkedin' },
  { id: 'act5', time: '10:39:10', type: 'sale', location: 'Tokyo, Japan', amount: 320.5, message: 'High-value purchase from Google PMax Shopping', platform: 'google' }
];

const geographicLocations = [
  'London, UK', 'New York, USA', 'Paris, France', 'Munich, Germany', 'Sydney, Australia', 
  'Tokyo, Japan', 'San Francisco, USA', 'Toronto, Canada', 'Milan, Italy', 'Zurich, Switzerland'
];

export const MockDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [workspace, setWorkspace] = useState<string>('Aether Growth Agency');
  const [campaigns, setCampaigns] = useState<AdCampaign[]>(initialCampaigns);
  const [insights, setInsights] = useState<AIInsight[]>(initialInsights);
  const [alerts, setAlerts] = useState<MetricAlert[]>(initialAlerts);
  const [activities, setActivities] = useState<LiveActivity[]>(initialActivities);
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [attributionWindow, setAttributionWindow] = useState<string>('7d-click-1d-view');
  const [forecastSpendMultiplier, setForecastSpendMultiplier] = useState<number>(1.2);
  const [isSyncingAll, setIsSyncingAll] = useState<boolean>(false);
  
  const [whiteLabel, setWhiteLabel] = useState({
    brandName: 'AETHER INTEL',
    primaryColor: '#ECEAE6', // Warm Pearl Cream
    logoUrl: '',
    customDomain: 'analytics.aethergrowth.com'
  });

  const [budgetSliders, setBudgetSliders] = useState<Record<string, number>>({
    meta: 35,
    google: 40,
    tiktok: 15,
    pinterest: 5,
    linkedin: 3,
    taboola: 1,
    outbrain: 1,
  });

  const [pixelEvents, setPixelEvents] = useState([
    { id: 'px1', name: 'Purchase (Shopify Event)', status: 'active' as const, volume24h: 3120, type: 'Server-side API' },
    { id: 'px2', name: 'Initiate Checkout', status: 'active' as const, volume24h: 8940, type: 'Meta Browser SDK' },
    { id: 'px3', name: 'Add To Cart (blended)', status: 'active' as const, volume24h: 15420, type: 'Shopify Web Pixel' },
    { id: 'px4', name: 'View Content (UGC Page)', status: 'active' as const, volume24h: 42800, type: 'TikTok Browser Pixel' },
    { id: 'px5', name: 'Lead Form Submit', status: 'warning' as const, volume24h: 140, type: 'Google Web Tag API' }
  ]);

  // Dark/Light Class Setter
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  // Background Tick Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Randomly update campaign telemetry
      setCampaigns(prevCampaigns => 
        prevCampaigns.map(cam => {
          if (cam.status === 'paused') return cam;
          const isMeta = cam.platform === 'meta';
          const incrementFactor = Math.random() * 8 + 2;
          const spendDelta = incrementFactor;
          
          // Boost performance slightly based on budget slider allocation
          const allocationWeight = (budgetSliders[cam.platform] || 10) / 20;
          const roasBoost = allocationWeight * 0.05;
          const currentRoas = Math.max(1.2, cam.roas + (Math.random() * 0.06 - 0.03) + roasBoost);
          const revenueDelta = spendDelta * currentRoas;
          
          const clickDelta = Math.floor(spendDelta / cam.cpc) || 1;
          const impressionDelta = Math.floor(clickDelta / (cam.ctr / 100)) || 10;
          const conversionDelta = Math.random() > 0.65 ? Math.floor(clickDelta * 0.06) : 0;

          return {
            ...cam,
            spend: Math.round((cam.spend + spendDelta) * 100) / 100,
            revenue: Math.round((cam.revenue + revenueDelta) * 100) / 100,
            clicks: cam.clicks + clickDelta,
            impressions: cam.impressions + impressionDelta,
            roas: Math.round(currentRoas * 10) / 10,
            conversions: cam.conversions + conversionDelta
          };
        })
      );

      // 2. Generate Random Geographical Sales Activities
      if (Math.random() > 0.4) {
        const randLoc = geographicLocations[Math.floor(Math.random() * geographicLocations.length)];
        const randAmount = Math.floor(Math.random() * 250 + 49) + Math.random();
        const randPlatformIdx = Math.floor(Math.random() * 4);
        const platforms = ['meta', 'google', 'tiktok', 'pinterest'];
        const chosenPlatform = platforms[randPlatformIdx];
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];

        const newActivity: LiveActivity = {
          id: `act_${Date.now()}`,
          time: timeStr,
          type: 'sale',
          location: randLoc,
          amount: Math.round(randAmount * 100) / 100,
          message: `New sale in ${randLoc}: $${randAmount.toFixed(2)} (${chosenPlatform} Ads)`,
          platform: chosenPlatform
        };

        setActivities(prev => [newActivity, ...prev.slice(0, 39)]);

        // Log pixel triggers dynamically
        setPixelEvents(prev => prev.map(p => {
          if (p.name.includes('Purchase')) {
            return { ...p, volume24h: p.volume24h + 1 };
          }
          if (p.name.includes('Add To Cart') && Math.random() > 0.4) {
            return { ...p, volume24h: p.volume24h + 1 };
          }
          return p;
        }));
      }

    }, 2500);

    return () => clearInterval(interval);
  }, [budgetSliders]);

  // Syncing Animation Simulation
  const syncAllCampaigns = () => {
    setIsSyncingAll(true);
    setIntegrations(prev => prev.map(i => i.status === 'connected' ? { ...i, status: 'syncing', lastSync: 'Syncing...' } : i));
    
    setTimeout(() => {
      setIsSyncingAll(false);
      const now = new Date();
      const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      setIntegrations(prev => prev.map(i => i.status === 'syncing' ? { 
        ...i, 
        status: 'connected', 
        lastSync: `Just now (${timeStr})`,
        apiCallsToday: i.apiCallsToday + Math.floor(Math.random() * 50 + 10) 
      } : i));

      const syncActivity: LiveActivity = {
        id: `act_sync_${Date.now()}`,
        time: now.toTimeString().split(' ')[0],
        type: 'sync',
        location: 'All Platforms',
        message: 'Global sync requested: Aggregated 9 channels successfully.',
        platform: 'system'
      };
      setActivities(prev => [syncActivity, ...prev]);
    }, 2000);
  };

  const toggleCampaignStatus = (id: string) => {
    setCampaigns(prev => prev.map(cam => cam.id === id ? {
      ...cam,
      status: cam.status === 'active' ? 'paused' : 'active'
    } : cam));
  };

  const updateCampaignBudget = (id: string, newSpend: number) => {
    setCampaigns(prev => prev.map(cam => cam.id === id ? {
      ...cam,
      spend: newSpend,
      revenue: Math.round(newSpend * cam.roas * 100) / 100
    } : cam));
  };

  const applyInsight = (id: string) => {
    setInsights(prev => prev.map(ins => ins.id === id ? { ...ins, applied: true } : ins));
    
    // Simulate ROAS Boost on Campaign relative to platform
    const targetInsight = insights.find(ins => ins.id === id);
    if (targetInsight) {
      setCampaigns(prev => prev.map(cam => {
        if (cam.platform === targetInsight.platform || (targetInsight.platform === 'general' && cam.platform === 'meta')) {
          const boostedRoas = Math.round((cam.roas + 0.4) * 10) / 10;
          return {
            ...cam,
            roas: boostedRoas,
            revenue: Math.round(cam.spend * boostedRoas * 100) / 100
          };
        }
        return cam;
      }));
    }
  };

  const connectIntegration = (id: string) => {
    setIntegrations(prev => prev.map(i => i.id === id ? {
      ...i,
      status: 'connected',
      lastSync: 'Connected'
    } : i));
  };

  const triggerLiveEvent = (name: string) => {
    setPixelEvents(prev => prev.map(p => p.name === name ? {
      ...p,
      volume24h: p.volume24h + 1,
      status: 'active'
    } : p));

    const now = new Date();
    const triggerAct: LiveActivity = {
      id: `pixel_${Date.now()}`,
      time: now.toTimeString().split(' ')[0],
      type: 'click',
      location: 'Interactive Dev Panel',
      message: `Pixel Event triggered manually: ${name}`,
      platform: 'pixel'
    };
    setActivities(prev => [triggerAct, ...prev]);
  };

  const addAlert = (alert: Omit<MetricAlert, 'id' | 'currentValue' | 'status'>) => {
    const newAlert: MetricAlert = {
      ...alert,
      id: `al_${Date.now()}`,
      currentValue: Math.floor(Math.random() * 30 + 10),
      status: 'active'
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'resolved' } : a));
  };

  // 3. Compute Blended Unified System Telemetry
  const blendedMetrics = campaigns.reduce((acc, cam) => {
    acc.spend += cam.spend;
    acc.revenue += cam.revenue;
    acc.clicks += cam.clicks;
    acc.impressions += cam.impressions;
    acc.conversions += cam.conversions;
    return acc;
  }, { spend: 0, revenue: 0, clicks: 0, impressions: 0, conversions: 0 });

  const blendedRoas = blendedMetrics.spend > 0 
    ? Math.round((blendedMetrics.revenue / blendedMetrics.spend) * 100) / 100
    : 0;

  const blendedCtr = blendedMetrics.impressions > 0
    ? Math.round((blendedMetrics.clicks / blendedMetrics.impressions) * 10000) / 100
    : 0;

  const blendedCpc = blendedMetrics.clicks > 0
    ? Math.round((blendedMetrics.spend / blendedMetrics.clicks) * 100) / 100
    : 0;

  // Marketing Efficiency Ratio (MER) is dynamic here
  const blendedMer = blendedRoas * 0.95;

  return (
    <MockDataContext.Provider value={{
      isDark,
      toggleTheme,
      workspace,
      setWorkspace,
      campaigns,
      insights,
      alerts,
      activities,
      integrations,
      team,
      budgetSliders,
      setBudgetSliders,
      attributionWindow,
      setAttributionWindow,
      whiteLabel,
      setWhiteLabel,
      pixelEvents,
      forecastSpendMultiplier,
      setForecastSpendMultiplier,
      isSyncingAll,
      syncAllCampaigns,
      
      toggleCampaignStatus,
      updateCampaignBudget,
      applyInsight,
      connectIntegration,
      triggerLiveEvent,
      addAlert,
      resolveAlert,
      
      blendedMetrics: {
        spend: Math.round(blendedMetrics.spend * 100) / 100,
        revenue: Math.round(blendedMetrics.revenue * 100) / 100,
        roas: blendedRoas,
        mer: Math.round(blendedMer * 100) / 100,
        ctr: blendedCtr,
        cpc: blendedCpc,
        conversions: blendedMetrics.conversions
      }
    }}>
      {children}
    </MockDataContext.Provider>
  );
};

export const useMockData = () => {
  const context = useContext(MockDataContext);
  if (!context) {
    throw new Error('useMockData must be used within a MockDataProvider');
  }
  return context;
};
