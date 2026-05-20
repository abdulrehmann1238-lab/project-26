import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, RadialBarChart, RadialBar, Legend, LineChart, Line
} from 'recharts';
import { 
  ArrowUpRight, RefreshCw, Sparkles, Check, Play, FileText, 
  Laptop, Link2, ChevronRight, Download, MapPin
} from 'lucide-react';
import { useMockData } from '../../hooks/useMockData';
import type { ActiveView } from '../../types/dashboard';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

interface SubViewsProps {
  view: ActiveView;
  onNavigate: (view: ActiveView) => void;
}

export const SubViews: React.FC<SubViewsProps> = ({ view, onNavigate }) => {
  const {
    isDark, toggleTheme, workspace, setWorkspace, campaigns, insights, 
    alerts, activities, integrations, team, budgetSliders, setBudgetSliders,
    attributionWindow, setAttributionWindow, whiteLabel, setWhiteLabel,
    pixelEvents, forecastSpendMultiplier, setForecastSpendMultiplier,
    isSyncingAll, syncAllCampaigns, toggleCampaignStatus, updateCampaignBudget,
    applyInsight, connectIntegration, triggerLiveEvent, addAlert, resolveAlert,
    blendedMetrics
  } = useMockData();

  // Local state for sliders/inputs
  const [editingCampaignId, setEditingCampaignId] = useState<string | null>(null);
  const [editingBudget, setEditingBudget] = useState<number>(0);
  const [attributionModel, setAttributionModel] = useState<'decay' | 'linear' | 'first' | 'last'>('decay');
  const [loadingReport, setLoadingReport] = useState(false);
  const [reportProgress, setReportProgress] = useState(0);
  const [newAlertMetric, setNewAlertMetric] = useState('Cost Per Acquisition (CPA)');
  const [newAlertOperator, setNewAlertOperator] = useState<'greater_than' | 'less_than'>('greater_than');
  const [newAlertThreshold, setNewAlertThreshold] = useState(40);
  const [newAlertChannel, setNewAlertChannel] = useState('Meta Ads');
  
  // Custom White label inputs
  const [wlName, setWlName] = useState(whiteLabel.brandName);
  const [wlDomain, setWlDomain] = useState(whiteLabel.customDomain);
  const [wlColor, setWlColor] = useState(whiteLabel.primaryColor);

  // Agency margin markups
  const [agencyMargin, setAgencyMargin] = useState(10); // 10% fee

  const COLORS = ['#C5A880', '#1E2D42', '#7C8D80', '#4A6F70', '#E5E4E7'];
  const RADIAL_COLORS = ['#C5A880', '#1E2D42', '#7C8D80', '#4A6F70'];

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#C5A880', '#FAF9F6', '#2A2A28']
    });
  };

  const handleApplyInsight = (id: string) => {
    applyInsight(id);
    triggerConfetti();
  };

  // Simulated Report Builder
  const handleBuildReport = () => {
    setLoadingReport(true);
    setReportProgress(0);
    const interval = setInterval(() => {
      setReportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoadingReport(false);
            triggerConfetti();
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  // Simulated Alert Addition
  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    addAlert({
      metric: newAlertMetric,
      operator: newAlertOperator,
      threshold: newAlertThreshold,
      channel: newAlertChannel
    });
    triggerConfetti();
  };

  // Recharts fake data
  const revenueChartData = [
    { name: 'May 14', spend: 8900, revenue: 31200, roas: 3.5 },
    { name: 'May 15', spend: 9400, revenue: 33800, roas: 3.6 },
    { name: 'May 16', spend: 9200, revenue: 30360, roas: 3.3 },
    { name: 'May 17', spend: 10100, revenue: 36360, roas: 3.6 },
    { name: 'May 18', spend: 11400, revenue: 41040, roas: 3.6 },
    { name: 'May 19', spend: 10500, revenue: 37800, roas: 3.6 },
    { name: 'May 20', spend: blendedMetrics.spend / 10, revenue: blendedMetrics.revenue / 10, roas: blendedMetrics.roas },
  ];

  // AI Forecasting dynamic curve data
  const forecastData = Array.from({ length: 7 }, (_, i) => {
    const scale = forecastSpendMultiplier;
    const baseSpend = 42500 + i * 15000;
    const currentSpend = Math.round(baseSpend * scale);
    const efficiency = 3.6 - (currentSpend / 400000);
    const forecastedRevenue = Math.round(currentSpend * efficiency);
    return {
      spend: currentSpend,
      revenue: forecastedRevenue,
      roas: Math.round(efficiency * 10) / 10,
      day: `Level ${i + 1}`
    };
  });

  return (
    <div className="w-full flex-1 transition-all duration-300">
      
      {/* 1. EXECUTIVE OVERVIEW */}
      {view === 'overview' && (
        <div className="flex flex-col gap-8 animate-fadeIn">
          {/* Dashboard Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">Blended Ad Spend</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl">${blendedMetrics.spend.toLocaleString()}</span>
                <span className="font-mono text-[9px] text-emerald-500 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +4.2%
                </span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">Shopify Sales</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl">${blendedMetrics.revenue.toLocaleString()}</span>
                <span className="font-mono text-[9px] text-emerald-500 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +12.8%
                </span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">Blended ROAS</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl text-[#C5A880]">{blendedMetrics.roas.toFixed(2)}x</span>
                <span className="font-mono text-[9px] text-emerald-500 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +0.12x
                </span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">Marketing Efficiency Ratio</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl">{blendedMetrics.mer.toFixed(2)}x</span>
                <span className="font-mono text-[9px] text-emerald-500 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +8.1%
                </span>
              </div>
            </div>
          </div>

          {/* Revenue and Spend Graph */}
          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-display font-light text-base">Weekly Blended Performance</h3>
                <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider">aggregator: live channel handshakes</p>
              </div>
              <div className="flex gap-4 font-mono text-[9px] text-[#5C5A56] dark:text-[#A8A6A1]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-[#C5A880] rounded-xs" />
                  <span>Blended Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-[#1E2D42] dark:bg-[#E5E4E7] rounded-xs" />
                  <span>Media Budgets</span>
                </div>
              </div>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C5A880" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#C5A880" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1E2D42" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#1E2D42" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#2B2B2A' : '#ECEAE6'} />
                  <XAxis dataKey="name" stroke="#A8A6A1" fontSize={9} tickLine={false} />
                  <YAxis stroke="#A8A6A1" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`]} />
                  <Area type="monotone" dataKey="revenue" stroke="#C5A880" strokeWidth={1.5} fillOpacity={1} fill="url(#colorRev)" />
                  <Area type="monotone" dataKey="spend" stroke={isDark ? '#E5E4E7' : '#1E2D42'} strokeWidth={1.5} fillOpacity={1} fill="url(#colorSpend)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Geo Sales map mock ticker & quick events */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Live Activities ticker */}
            <div className="lg:col-span-6 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-display font-light text-base">Geographical Conversions Pulse</h3>
                  <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider">ledger verification queue</p>
                </div>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
              <div className="flex flex-col gap-4 max-h-[220px] overflow-y-auto pr-2 no-scrollbar">
                {activities.slice(0, 5).map((act) => (
                  <div key={act.id} className="flex justify-between items-start border-b border-[#FAF9F6] dark:border-[#2B2B2A] pb-3 last:border-0">
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#C5A880]/15 flex items-center justify-center font-mono text-[9px] uppercase font-semibold text-[#C5A880] shrink-0 mt-0.5">
                        {act.platform[0]}
                      </div>
                      <div>
                        <div className="text-xs font-sans font-medium">{act.message}</div>
                        <div className="font-mono text-[8px] text-[#A8A6A1] mt-0.5 uppercase">{act.location} // {act.time}</div>
                      </div>
                    </div>
                    {act.amount && (
                      <span className="font-display text-xs font-semibold text-emerald-500">+${act.amount}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Smart insights callout */}
            <div className="lg:col-span-6 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-[#C5A880] animate-pulse" />
                  <h3 className="font-display font-light text-base">Active Optimization Recommendations</h3>
                </div>
                <p className="font-sans text-xs text-[#5C5A56] dark:text-[#A8A6A1] leading-relaxed mb-6">
                  Our machine learning forecasting model analyzes recent ad CPM rates and identifies immediate margin-improving recommendations.
                </p>

                {insights.filter(ins => !ins.applied).slice(0, 1).map((ins) => (
                  <div key={ins.id} className="p-4 border border-[#C5A880]/20 rounded-xs bg-[#C5A880]/5">
                    <div className="flex justify-between text-xs font-display font-medium text-[#C5A880] uppercase tracking-wider mb-1">
                      <span>{ins.title}</span>
                      <span>{ins.impact}</span>
                    </div>
                    <p className="font-sans text-[10px] text-[#5C5A56] dark:text-[#A8A6A1] leading-relaxed">{ins.description}</p>
                    <button
                      onClick={() => handleApplyInsight(ins.id)}
                      className="mt-3 px-3 py-1.5 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black rounded-xs text-[9px] font-mono tracking-widest uppercase hover:opacity-90 transition-all flex items-center gap-1"
                    >
                      <span>APPLY OPTIMIZATION</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => onNavigate('ai-insights')}
                className="w-full mt-6 py-2.5 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-[#FAF9F6] dark:hover:bg-[#121212] text-[10px] font-mono tracking-widest uppercase transition-all rounded-xs text-center block"
              >
                VIEW ALL 4 ACTIVE OPPORTUNITIES
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. CAMPAIGN ANALYTICS */}
      {view === 'campaigns' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-display font-light text-xl">Aggregated Campaign Analytics</h2>
              <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">interactive ad buy ledger</p>
            </div>
            <button
              onClick={syncAllCampaigns}
              disabled={isSyncingAll}
              className="px-4 py-2 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-white dark:hover:bg-[#1E1E1D] text-[10px] font-mono tracking-widest uppercase transition-all rounded-xs flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin' : ''}`} />
              <span>{isSyncingAll ? 'REFRESHING LEDGER...' : 'SYNC ALL APIs'}</span>
            </button>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm shadow-premium overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[#E7E5E1] dark:border-[#3C3C3A] font-mono text-[9px] uppercase tracking-wider text-[#A8A6A1]">
                  <th className="p-4">Campaign Name</th>
                  <th className="p-4">Channel</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Ad Spend</th>
                  <th className="p-4 text-right">Conversions</th>
                  <th className="p-4 text-right">CPA</th>
                  <th className="p-4 text-right">ROAS</th>
                  <th className="p-4 text-right">Revenue</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((cam) => {
                  const isEditing = editingCampaignId === cam.id;
                  const cpa = cam.conversions > 0 ? cam.spend / cam.conversions : cam.spend;
                  return (
                    <tr key={cam.id} className="border-b border-[#FAF9F6] dark:border-[#2B2B2A] last:border-0 hover:bg-[#FAF9F6]/50 dark:hover:bg-[#1C1C1B]">
                      <td className="p-4 font-medium text-[#2A2A28] dark:text-[#ECEAE6]">{cam.name}</td>
                      <td className="p-4">
                        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-[#E7E5E1]/40 dark:bg-[#3C3C3A]/40 rounded-xs">
                          {cam.platform}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => toggleCampaignStatus(cam.id)}
                          className={`font-mono text-[8px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                            cam.status === 'active' 
                              ? 'bg-emerald-500/10 text-emerald-500' 
                              : 'bg-rose-500/10 text-rose-500'
                          }`}
                        >
                          {cam.status}
                        </button>
                      </td>
                      <td className="p-4 text-right font-mono">
                        {isEditing ? (
                          <input 
                            type="number" 
                            value={editingBudget}
                            onChange={(e) => setEditingBudget(Number(e.target.value))}
                            className="w-20 px-2 py-1 bg-white dark:bg-[#121212] border border-[#C5A880] text-right rounded-xs font-mono"
                          />
                        ) : (
                          `$${cam.spend.toLocaleString()}`
                        )}
                      </td>
                      <td className="p-4 text-right font-mono">{cam.conversions.toLocaleString()}</td>
                      <td className="p-4 text-right font-mono">${cpa.toFixed(2)}</td>
                      <td className={`p-4 text-right font-mono font-semibold ${cam.roas >= 3.0 ? 'text-[#C5A880]' : ''}`}>
                        {cam.roas.toFixed(2)}x
                      </td>
                      <td className="p-4 text-right font-mono font-medium">${cam.revenue.toLocaleString()}</td>
                      <td className="p-4 text-center">
                        <div className="flex gap-2 justify-center">
                          {isEditing ? (
                            <button
                              onClick={() => {
                                updateCampaignBudget(cam.id, editingBudget);
                                setEditingCampaignId(null);
                                triggerConfetti();
                              }}
                              className="px-2 py-1 bg-[#C5A880] text-[#121212] font-mono text-[8px] uppercase tracking-wider rounded-xs font-semibold"
                            >
                              Save
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingCampaignId(cam.id);
                                setEditingBudget(cam.spend);
                              }}
                              className="px-2 py-1 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-white dark:hover:bg-[#121212] font-mono text-[8px] uppercase tracking-wider rounded-xs"
                            >
                              Edit Spend
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. CROSS-PLATFORM ATTRIBUTION */}
      {view === 'attribution' && (
        <div className="flex flex-col gap-8 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Aggregated Multi-Touch Attribution</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">reconcile ad click double-count inflation</p>
          </div>

          {/* Attributions model toggles */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {(['decay', 'linear', 'first', 'last'] as const).map((model) => (
              <button
                key={model}
                onClick={() => setAttributionModel(model)}
                className={`p-6 border rounded-sm text-left transition-all ${
                  attributionModel === model
                    ? 'border-[#C5A880] bg-[#C5A880]/5 text-[#C5A880]'
                    : 'border-[#E7E5E1] dark:border-[#3C3C3A] bg-white dark:bg-[#1E1E1D] hover:scale-[1.01]'
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                  {model === 'decay' ? 'Time Decay' : model === 'linear' ? 'Linear Split' : model === 'first' ? 'First Click' : 'Last Session Click'}
                </div>
                <p className="font-sans text-[10px] text-[#A8A6A1] mt-2 leading-relaxed">
                  {model === 'decay' ? 'Distributes credit closer to the purchase tick.' : model === 'linear' ? 'Gives equal coefficient share to all ad touchpoints.' : model === 'first' ? 'Attributes 100% of the customer credit to the very first click ad node.' : 'Attributes 100% credit to the conversion-direct ad source.'}
                </p>
              </button>
            ))}
          </div>

          {/* Model Weights Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Visual weights bar chart */}
            <div className="lg:col-span-8 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Channel Credits Reconciliation</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Meta Ads', directPlatformClaim: 1450, reconciledBlendedCredit: attributionModel === 'decay' ? 950 : attributionModel === 'linear' ? 1200 : 450 },
                    { name: 'Google Ads', directPlatformClaim: 1820, reconciledBlendedCredit: attributionModel === 'decay' ? 1420 : attributionModel === 'linear' ? 1100 : 1720 },
                    { name: 'TikTok Ads', directPlatformClaim: 980, reconciledBlendedCredit: attributionModel === 'decay' ? 410 : attributionModel === 'linear' ? 680 : 250 },
                    { name: 'Pinterest Ads', directPlatformClaim: 450, reconciledBlendedCredit: attributionModel === 'decay' ? 310 : attributionModel === 'linear' ? 380 : 120 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#2B2B2A' : '#ECEAE6'} />
                    <XAxis dataKey="name" stroke="#A8A6A1" fontSize={9} tickLine={false} />
                    <YAxis stroke="#A8A6A1" fontSize={9} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(value) => [`${value} Sales`]} />
                    <Bar dataKey="directPlatformClaim" fill={isDark ? '#3C3C3A' : '#E5E4E7'} radius={[2, 2, 0, 0]} name="Ad Network Self-Claim" />
                    <Bar dataKey="reconciledBlendedCredit" fill="#C5A880" radius={[2, 2, 0, 0]} name="Reconciled Ledger True Credit" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Reconciliation logs */}
            <div className="lg:col-span-4 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium flex flex-col justify-between">
              <div>
                <h3 className="font-display font-light text-base mb-4">Verification Ledger</h3>
                <div className="flex flex-col gap-4 text-xs font-sans">
                  <div className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                    <span className="font-mono text-[9px] text-[#A8A6A1] uppercase block">Attribution Mismatch Ratio</span>
                    <div className="font-display text-lg font-light mt-1 text-[#2A2A28] dark:text-[#ECEAE6]">
                      {attributionModel === 'decay' ? '2.1%' : attributionModel === 'linear' ? '4.8%' : '14.5%'}
                    </div>
                  </div>
                  <div className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                    <span className="font-mono text-[9px] text-[#A8A6A1] uppercase block">GA4 Session Mappings</span>
                    <div className="font-display text-lg font-light mt-1 text-[#C5A880]">
                      {attributionModel === 'decay' ? '98.2%' : attributionModel === 'linear' ? '92.4%' : '84.0%'}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-[#FAF9F6] dark:border-[#2A2A29] pt-4 mt-4 font-mono text-[9px] text-[#A8A6A1] uppercase">
                ATTRIBUTION MATRIX STABLE
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 4. AI INSIGHTS */}
      {view === 'ai-insights' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">AI Telemetry Insights Feed</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">predictive optimization engines</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {insights.map((ins) => (
              <div 
                key={ins.id} 
                className={`bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium relative ${
                  ins.applied ? 'opacity-65 border-l-4 border-l-emerald-500' : 'border-l-4 border-l-[#C5A880]'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs text-[#A8A6A1] font-semibold">
                      {ins.platform}
                    </span>
                    <h3 className="font-display font-medium text-sm mt-2">{ins.title}</h3>
                  </div>
                  <span className="font-mono text-[10px] text-[#C5A880] font-bold">{ins.impact}</span>
                </div>

                <p className="font-sans text-xs text-[#5C5A56] dark:text-[#A8A6A1] leading-relaxed mb-6">
                  {ins.description}
                </p>

                <div className="flex justify-between items-center border-t border-[#FAF9F6] dark:border-[#2A2A29] pt-4">
                  <span className="font-mono text-[8px] text-[#A8A6A1] uppercase">Difficulty: {ins.difficulty}</span>
                  {ins.applied ? (
                    <span className="font-mono text-[9px] text-emerald-500 flex items-center gap-1 font-semibold uppercase">
                      <Check className="w-3.5 h-3.5" /> Strategy Active
                    </span>
                  ) : (
                    <button
                      onClick={() => handleApplyInsight(ins.id)}
                      className="px-4 py-2 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black rounded-xs text-[10px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      <span>Apply Optimization</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. BUDGET ALLOCATION */}
      {view === 'budget-allocation' && (
        <div className="flex flex-col gap-8 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Dynamic Budget Reallocation</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">reallocate spend across meta, google, tiktok in real time</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            
            {/* Reallocation Sliders Panel */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Channel Allocation Matrix</h3>
              <div className="flex flex-col gap-6">
                {Object.entries(budgetSliders).map(([channel, percentage]) => (
                  <div key={channel} className="border-b border-[#FAF9F6] dark:border-[#2B2B2A] pb-4 last:border-0">
                    <div className="flex justify-between items-center font-mono text-[10px] uppercase text-[#5C5A56] dark:text-[#A8A6A1] mb-2">
                      <span className="font-semibold text-[#2A2A28] dark:text-[#ECEAE6]">{channel} Ads</span>
                      <span className="text-[#C5A880]">{percentage}%</span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={percentage}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setBudgetSliders(prev => ({
                            ...prev,
                            [channel]: val
                          }));
                        }}
                        className="flex-1 accent-[#C5A880] h-1 bg-[#E7E5E1] dark:bg-[#3C3C3A] rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Impact Forecast Panel */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
              <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
                <h3 className="font-display font-light text-base mb-4">Simulated Telemetry Impact</h3>
                <p className="font-sans text-xs text-[#5C5A56] dark:text-[#A8A6A1] leading-relaxed mb-6">
                  Adjusting these weights distributes daily ad spend. Channels with higher allocations receive media bid boosts, modifying forecast yields.
                </p>

                <div className="flex flex-col gap-4 font-sans text-xs">
                  <div className="p-4 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex justify-between items-center">
                    <span className="font-mono text-[9px] text-[#A8A6A1] uppercase">Expected Weekly ROAS</span>
                    <span className="font-display text-lg font-light text-[#C5A880]">
                      {(3.4 + ((budgetSliders.google + budgetSliders.meta - budgetSliders.linkedin) / 200)).toFixed(2)}x
                    </span>
                  </div>
                  <div className="p-4 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex justify-between items-center">
                    <span className="font-mono text-[9px] text-[#A8A6A1] uppercase">Expected Blended CPC</span>
                    <span className="font-display text-lg font-light text-[#2A2A28] dark:text-[#ECEAE6]">
                      ${(2.8 - ((budgetSliders.tiktok + budgetSliders.pinterest) / 100)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  triggerConfetti();
                }}
                className="w-full py-4 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black rounded-xs text-[11px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-98 transition-all shadow-premium"
              >
                APPLY ALLOCATION VALUES
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 6. AUDIENCE INTELLIGENCE */}
      {view === 'audience' && (
        <div className="flex flex-col gap-8 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Audience & Demographic Intelligence</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">cohort demographics and interest maps</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Age/Gender split */}
            <div className="lg:col-span-6 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Age Breakdown Index</h3>
              <div className="h-[250px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" barSize={10} data={[
                    { name: '18-24 (Gen Z)', uv: 48, fill: '#E5E4E7' },
                    { name: '25-34 (Millennials)', uv: 88, fill: '#7C8D80' },
                    { name: '35-44 (Gen X)', uv: 68, fill: '#1E2D42' },
                    { name: '45+ (Boomers)', uv: 32, fill: '#C5A880' }
                  ]}>
                    <RadialBar label={{ position: 'insideStart', fill: '#A8A6A1', fontSize: 9 }} background dataKey="uv" />
                    <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: 9, fontFamily: 'monospace' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Interest Cohort Retention table */}
            <div className="lg:col-span-6 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Interest Cohort Lifetime Value</h3>
              <div className="flex flex-col gap-4 font-sans text-xs">
                {[
                  { name: 'Luxury Aesthetics', weight: 'High Interest', val: '42.8%', ltv: '$485' },
                  { name: 'Sustainable Fashion', weight: 'Medium Interest', val: '28.1%', ltv: '$320' },
                  { name: 'Home Interior Pins', weight: 'Targeted Intent', val: '18.4%', ltv: '$280' },
                  { name: 'Direct Search High intent', weight: 'Organic conversion', val: '10.7%', ltv: '$680' }
                ].map((cohort) => (
                  <div key={cohort.name} className="flex justify-between items-center border-b border-[#FAF9F6] dark:border-[#2B2B2A] pb-3 last:border-0">
                    <div>
                      <div className="font-semibold text-xs text-[#2A2A28] dark:text-[#ECEAE6]">{cohort.name}</div>
                      <span className="font-mono text-[8px] text-[#A8A6A1] uppercase">{cohort.weight}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-xs">{cohort.val} share</div>
                      <span className="font-mono text-[9px] text-[#C5A880] font-bold">LTV: {cohort.ltv}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. CREATIVE PERFORMANCE */}
      {view === 'creative' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Creative Performance Suite</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">video CTR and hook-rate metrics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: 'cr1', title: 'Summer Collection - UGC Hook', ctr: '4.82%', thumb: '62.4%', spend: 18000, revenue: 68400, roas: 3.8 },
              { id: 'cr2', title: 'Aesthetic Clean Minimalist cut', ctr: '3.41%', thumb: '48.9%', spend: 12000, revenue: 38400, roas: 3.2 },
              { id: 'cr3', title: 'Product Unboxing & Review', ctr: '2.84%', thumb: '38.2%', spend: 15000, revenue: 33000, roas: 2.2 }
            ].map((creative) => (
              <div 
                key={creative.id} 
                className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-5 shadow-premium flex flex-col justify-between transition-all hover:scale-[1.01] hover:shadow-2xl"
              >
                <div>
                  {/* Fake Video Preview Box */}
                  <div className="h-[140px] bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex items-center justify-center mb-4 relative group cursor-pointer">
                    <Play className="w-8 h-8 text-[#C5A880] group-hover:scale-110 transition-transform" />
                    <span className="absolute bottom-2 left-2 font-mono text-[8px] text-[#A8A6A1] uppercase">UGC Spark ad format</span>
                  </div>

                  <h3 className="font-display font-medium text-xs text-[#2A2A28] dark:text-[#ECEAE6] mb-3">{creative.title}</h3>
                  
                  {/* Telemetries */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-[#FAF9F6] dark:bg-[#121212] p-2 border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                      <span className="font-mono text-[8px] text-[#A8A6A1] uppercase block">CTR (Link Click)</span>
                      <span className="font-display text-xs font-semibold mt-0.5 block">{creative.ctr}</span>
                    </div>
                    <div className="bg-[#FAF9F6] dark:bg-[#121212] p-2 border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                      <span className="font-mono text-[8px] text-[#A8A6A1] uppercase block">3s Thumb-Stop</span>
                      <span className="font-display text-xs font-semibold mt-0.5 block">{creative.thumb}</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-[#FAF9F6] dark:border-[#2B2B2A] pt-3 font-mono text-[9px] text-[#A8A6A1] uppercase">
                  <span>Spend: ${creative.spend.toLocaleString()}</span>
                  <span className="text-[#C5A880] font-bold">ROAS: {creative.roas.toFixed(1)}x</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. ROAS HEATMAPS */}
      {view === 'roas-heatmap' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">ROAS Conversion Heatmap Matrix</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">purchase frequency mapped to hours vs days</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium overflow-x-auto">
            <h3 className="font-display font-light text-base mb-6">Conversion Volume Heatmap</h3>
            <div className="flex flex-col gap-2 min-w-[600px]">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <div key={day} className="flex gap-2 items-center">
                  <span className="w-8 font-mono text-[10px] text-[#A8A6A1] uppercase text-right mr-2">{day}</span>
                  {Array.from({ length: 12 }, (_, i) => {
                    const seed = (day.charCodeAt(0) + i) % 5;
                    let bgColor = 'bg-white dark:bg-[#121212]';
                    let text = 'text-[#A8A6A1]/40';
                    if (seed === 1) { bgColor = 'bg-[#C5A880]/10'; text = 'text-[#C5A880]/50'; }
                    if (seed === 2) { bgColor = 'bg-[#C5A880]/20'; text = 'text-[#C5A880]/70'; }
                    if (seed === 3) { bgColor = 'bg-[#C5A880]/40'; text = 'text-white dark:text-black'; }
                    if (seed === 4) { bgColor = 'bg-[#C5A880]'; text = 'text-black dark:text-white font-bold'; }
                    return (
                      <div 
                        key={i} 
                        className={`flex-1 h-8 rounded-xs flex items-center justify-center font-mono text-[8px] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 ${bgColor} ${text}`}
                      >
                        {((seed + 1.2)).toFixed(1)}x
                      </div>
                    );
                  })}
                </div>
              ))}
              <div className="flex gap-2 items-center mt-3 border-t border-[#FAF9F6] dark:border-[#2B2B2A] pt-3 pl-10 font-mono text-[8px] text-[#A8A6A1] uppercase">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} className="flex-1 text-center">{i * 2}:00</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. FUNNEL ANALYTICS */}
      {view === 'funnel' && (
        <div className="flex flex-col gap-8 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Conversion Funnel Analytics</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">multi-stage checkout dropoff rates</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <h3 className="font-display font-light text-base mb-6">Blended Traffic Pipeline Conversion</h3>
            <div className="flex flex-col gap-6">
              {[
                { stage: '1. Ad Impressions', count: 4500000, pct: '100%' },
                { stage: '2. Ad Clicks (CTR: 3.4%)', count: 154000, pct: '3.4%' },
                { stage: '3. Add To Carts', count: 18480, pct: '12.0%' },
                { stage: '4. Initiated Checkouts', count: 8940, pct: '48.4%' },
                { stage: '5. Completed Purchase Sales', count: 3120, pct: '34.9%' }
              ].map((stage, idx) => (
                <div key={stage.stage} className="flex items-center gap-6">
                  <div className="w-48 font-display text-xs font-medium text-[#2A2A28] dark:text-[#ECEAE6]">{stage.stage}</div>
                  <div className="flex-1 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 h-6 rounded-xs overflow-hidden relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: stage.pct.includes('100') ? '100%' : `${parseFloat(stage.pct) * 2}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-[#C5A880]"
                    />
                    <span className="absolute inset-0 flex items-center justify-end px-4 font-mono text-[9px] text-[#A8A6A1] font-semibold">
                      {stage.count.toLocaleString()} ({stage.pct})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 10. REAL-TIME MONITORING */}
      {view === 'real-time' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-display font-light text-xl">Real-Time Telemetry Monitor</h2>
              <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">streaming purchase triggers ledger</p>
            </div>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <h3 className="font-display font-light text-base mb-4">Ad Clicks & Conversions Log Queue</h3>
            <div className="flex flex-col gap-3 font-mono text-[10px] max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
              {activities.map((act) => (
                <div key={act.id} className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      act.type === 'sale' ? 'bg-emerald-500' : act.type === 'click' ? 'bg-blue-400' : 'bg-[#C5A880]'
                    }`} />
                    <span className="text-[#A8A6A1]">[{act.time}]</span>
                    <span className="text-[#2A2A28] dark:text-[#ECEAE6] font-sans font-medium">{act.message}</span>
                  </div>
                  <span className="uppercase text-[9px] border border-[#E7E5E1]/80 dark:border-[#3C3C3A] px-2 py-0.5 rounded-xs font-mono text-[#A8A6A1]">
                    {act.platform}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 11. AUTOMATED REPORTS */}
      {view === 'reports' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Automated Report Builder</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">configure and export media buy reports</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <h3 className="font-display font-light text-base mb-6">PDF Document Generator</h3>
            
            {loadingReport ? (
              <div className="py-12 flex flex-col items-center justify-center">
                <RefreshCw className="w-8 h-8 animate-spin text-[#C5A880] mb-4" />
                <span className="font-mono text-xs uppercase tracking-widest mb-2">Assembling Compiled Telemetry PDF</span>
                <div className="w-48 bg-[#FAF9F6] dark:bg-[#121212] h-1 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-full overflow-hidden">
                  <div className="h-full bg-[#C5A880]" style={{ width: `${reportProgress}%` }} />
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-4 border border-[#E7E5E1]/50 dark:border-[#3C3C3A]/50 rounded-xs">
                    <span className="font-mono text-[10px] text-[#A8A6A1] uppercase tracking-wider block mb-3">Report Scope</span>
                    <label className="flex items-center gap-2 text-xs font-sans mb-2">
                      <input type="checkbox" defaultChecked className="accent-[#C5A880]" />
                      Blended ROAS Ledger
                    </label>
                    <label className="flex items-center gap-2 text-xs font-sans mb-2">
                      <input type="checkbox" defaultChecked className="accent-[#C5A880]" />
                      Cohort Demographics
                    </label>
                    <label className="flex items-center gap-2 text-xs font-sans">
                      <input type="checkbox" className="accent-[#C5A880]" />
                      Pixel Log Diagnostician
                    </label>
                  </div>
                  
                  <div className="p-4 border border-[#E7E5E1]/50 dark:border-[#3C3C3A]/50 rounded-xs">
                    <span className="font-mono text-[10px] text-[#A8A6A1] uppercase tracking-wider block mb-3">Schedule frequency</span>
                    <select className="w-full bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2 rounded-xs font-mono text-xs focus:outline-none">
                      <option>Daily Blended digest</option>
                      <option>Weekly Strategy review</option>
                      <option>Monthly Executive summary</option>
                    </select>
                  </div>

                  <div className="p-4 border border-[#E7E5E1]/50 dark:border-[#3C3C3A]/50 rounded-xs">
                    <span className="font-mono text-[10px] text-[#A8A6A1] uppercase tracking-wider block mb-3">Recipient Integrations</span>
                    <label className="flex items-center gap-2 text-xs font-sans mb-2">
                      <input type="checkbox" defaultChecked className="accent-[#C5A880]" />
                      Adrian (adrian@aethergrowth.com)
                    </label>
                    <label className="flex items-center gap-2 text-xs font-sans">
                      <input type="checkbox" className="accent-[#C5A880]" />
                      Slack #marketing-leads channel
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleBuildReport}
                  className="px-6 py-3 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black rounded-xs text-[11px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-95 transition-all shadow-premium self-start flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>COMPILE AND GENERATE PDF NOW</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 12. TEAM COLLABORATION */}
      {view === 'team' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Team Workspace Control</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">team members and system access credentials</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm shadow-premium overflow-hidden">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[#E7E5E1] dark:border-[#3C3C3A] font-mono text-[9px] uppercase tracking-wider text-[#A8A6A1]">
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Workspace Role</th>
                  <th className="p-4">Access Status</th>
                </tr>
              </thead>
              <tbody>
                {team.map((member) => (
                  <tr key={member.id} className="border-b border-[#FAF9F6] dark:border-[#2B2B2A] last:border-0 hover:bg-[#FAF9F6]/50 dark:hover:bg-[#1C1C1B]">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#C5A880]/15 flex items-center justify-center font-mono text-[10px] font-semibold text-[#C5A880]">
                        {member.avatar}
                      </div>
                      <span className="font-medium text-[#2A2A28] dark:text-[#ECEAE6]">{member.name}</span>
                    </td>
                    <td className="p-4 font-mono text-[#A8A6A1]">{member.email}</td>
                    <td className="p-4">{member.role}</td>
                    <td className="p-4">
                      <span className={`font-mono text-[8px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                        member.active ? 'bg-emerald-500/10 text-emerald-500' : 'bg-[#FAF9F6] dark:bg-[#3C3C3A] text-[#A8A6A1]'
                      }`}>
                        {member.active ? 'Active' : 'Offline'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 13. ALERTS CENTER */}
      {view === 'alerts' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Threshold Alerts Center</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">configure metric alerts for Cost-Per-Acquisition or ROAS fatigue</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            
            {/* Create Alert Form */}
            <div className="lg:col-span-5 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Create Metric Alert</h3>
              <form onSubmit={handleAddAlert} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] text-[#A8A6A1] uppercase">Metric</label>
                  <select 
                    value={newAlertMetric} 
                    onChange={(e) => setNewAlertMetric(e.target.value)}
                    className="w-full bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880]"
                  >
                    <option>Cost Per Acquisition (CPA)</option>
                    <option>Return on Ad Spend (ROAS)</option>
                    <option>Click-Through Rate (CTR)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] text-[#A8A6A1] uppercase">Trigger condition</label>
                    <select 
                      value={newAlertOperator} 
                      onChange={(e) => setNewAlertOperator(e.target.value as any)}
                      className="w-full bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880]"
                    >
                      <option value="greater_than">greater than</option>
                      <option value="less_than">less than</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] text-[#A8A6A1] uppercase">Threshold Value</label>
                    <input 
                      type="number" 
                      value={newAlertThreshold}
                      onChange={(e) => setNewAlertThreshold(Number(e.target.value))}
                      className="w-full bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] text-[#A8A6A1] uppercase">Ad Account Target</label>
                  <select 
                    value={newAlertChannel} 
                    onChange={(e) => setNewAlertChannel(e.target.value)}
                    className="w-full bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880]"
                  >
                    <option>Meta Ads</option>
                    <option>Google Ads</option>
                    <option>TikTok Ads</option>
                    <option>LinkedIn Ads</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black rounded-xs text-[10px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-98 transition-all shadow-premium"
                >
                  SAVE THRESHOLD TRIGGER
                </button>
              </form>
            </div>

            {/* Active Alerts List */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Active Alert Threshold Triggers</h3>
              <div className="flex flex-col gap-4">
                {alerts.map((al) => (
                  <div 
                    key={al.id} 
                    className={`p-4 border rounded-xs flex justify-between items-center ${
                      al.status === 'triggered' 
                        ? 'border-rose-500/20 bg-rose-500/5' 
                        : 'border-[#E7E5E1]/60 dark:border-[#3C3C3A]/60 bg-[#FAF9F6]/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-medium text-xs text-[#2A2A28] dark:text-[#ECEAE6]">{al.metric}</span>
                        <span className="font-mono text-[8px] uppercase px-1.5 py-0.5 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs text-[#A8A6A1]">
                          {al.channel}
                        </span>
                      </div>
                      <p className="font-sans text-[10px] text-[#A8A6A1] mt-1.5">
                        Triggered if value {al.operator === 'greater_than' ? '>' : '<'} {al.threshold}. Current: {al.currentValue}
                      </p>
                    </div>
                    {al.status === 'triggered' ? (
                      <button
                        onClick={() => resolveAlert(al.id)}
                        className="px-3 py-1.5 bg-rose-500 text-white font-mono text-[9px] uppercase tracking-wider rounded-xs hover:opacity-90"
                      >
                        Acknowledge
                      </button>
                    ) : (
                      <span className="font-mono text-[9px] text-[#A8A6A1] uppercase">Stable</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 14. INTEGRATIONS */}
      {view === 'integrations' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Ecosystem API Connectors</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">secure oauth credential connections matrix</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((int) => (
              <div key={int.id} className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[8px] uppercase px-2 py-0.5 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs text-[#A8A6A1]">
                      {int.category}
                    </span>
                    <span className={`font-mono text-[8px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                      int.status === 'connected' 
                        ? 'bg-emerald-500/10 text-emerald-500' 
                        : int.status === 'syncing' 
                        ? 'bg-amber-500/10 text-amber-500 animate-pulse'
                        : 'bg-[#FAF9F6] dark:bg-[#3C3C3A] text-[#A8A6A1]'
                    }`}>
                      {int.status}
                    </span>
                  </div>
                  
                  <h3 className="font-display font-medium text-sm mt-4">{int.name} API</h3>
                  <p className="font-mono text-[9px] text-[#A8A6A1] uppercase mt-1">API Requests Today: {int.apiCallsToday.toLocaleString()}</p>
                </div>

                <div className="border-t border-[#FAF9F6] dark:border-[#2B2B2A] pt-4 mt-6 flex justify-between items-center">
                  <span className="font-mono text-[8px] text-[#A8A6A1] uppercase">
                    {int.lastSync ? `Last Sync: ${int.lastSync}` : 'Disconnected'}
                  </span>
                  {int.status === 'disconnected' ? (
                    <button
                      onClick={() => {
                        connectIntegration(int.id);
                        triggerConfetti();
                      }}
                      className="px-3 py-1.5 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black font-mono text-[9px] uppercase tracking-widest rounded-xs"
                    >
                      Connect
                    </button>
                  ) : (
                    <Link2 className="w-3.5 h-3.5 text-[#C5A880]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 15. BILLING */}
      {view === 'billing' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Billing & Subscriptions Ledger</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">interactive pricing tier and invoices index</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <h3 className="font-display font-light text-base mb-6">Interactive Strategy Scaling Slider</h3>
            <div className="mb-8">
              <div className="flex justify-between font-mono text-[10px] uppercase text-[#A8A6A1] mb-2">
                <span>Enterprise Ad Budget Tier</span>
                <span className="text-[#C5A880] font-bold font-mono">Agency Pro Tiers</span>
              </div>
              <input 
                type="range" 
                min={1} 
                max={3} 
                defaultValue={2}
                className="w-full accent-[#C5A880] h-1 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[9px] text-[#A8A6A1] mt-2 uppercase">
                <span>1. Starter ($1,200/mo)</span>
                <span>2. Agency Enterprise ($3,500/mo)</span>
                <span>3. Custom Bespoke ($9,000/mo)</span>
              </div>
            </div>

            <h3 className="font-display font-light text-base mb-4 border-t border-[#FAF9F6] dark:border-[#2B2B2A] pt-6">Invoice Ledger History</h3>
            <div className="flex flex-col gap-3 font-sans text-xs">
              {[
                { inv: 'INV-2026-004', date: 'May 01, 2026', amt: '$3,500.00', status: 'Paid' },
                { inv: 'INV-2026-003', date: 'Apr 01, 2026', amt: '$3,500.00', status: 'Paid' },
                { inv: 'INV-2026-002', date: 'Mar 01, 2026', amt: '$1,200.00', status: 'Paid' }
              ].map((invoice) => (
                <div key={invoice.inv} className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#A8A6A1]" />
                    <span className="font-mono text-xs">{invoice.inv}</span>
                    <span className="text-[#A8A6A1] text-[10px]">{invoice.date}</span>
                  </div>
                  <div className="flex gap-4 items-center">
                    <span className="font-mono text-xs font-semibold">{invoice.amt}</span>
                    <span className="font-mono text-[8px] uppercase px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 rounded-xs font-semibold">
                      {invoice.status}
                    </span>
                    <button 
                      onClick={triggerConfetti}
                      className="text-[#C5A880] hover:underline text-[9px] font-mono uppercase"
                    >
                      Export PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 16. SETTINGS */}
      {view === 'settings' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">General System Settings</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">baseline attribution and local parameters configurations</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <h3 className="font-display font-light text-base mb-6">Default Telemetry Configurations</h3>
            <div className="flex flex-col gap-6 font-sans text-xs">
              <div className="grid md:grid-cols-2 gap-6 border-b border-[#FAF9F6] dark:border-[#2B2B2A] pb-4 last:border-0">
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-[#2A2A28] dark:text-[#ECEAE6]">Default Conversion Attribution Window</span>
                  <p className="text-[10px] text-[#A8A6A1] pr-6 leading-relaxed">Determines credit distribution constraints for Meta click and view handshakes.</p>
                </div>
                <select 
                  value={attributionWindow}
                  onChange={(e) => setAttributionWindow(e.target.value)}
                  className="bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880] self-start"
                >
                  <option value="7d-click-1d-view">7-Day Click // 1-Day View (Recommended)</option>
                  <option value="1d-click-only">1-Day Click Only (Conservative)</option>
                  <option value="30d-click-1d-view">30-Day Click // 1-Day View (Generous)</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6 border-b border-[#FAF9F6] dark:border-[#2B2B2A] pb-4 last:border-0">
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-[#2A2A28] dark:text-[#ECEAE6]">Primary Ledger Currency</span>
                  <p className="text-[10px] text-[#A8A6A1] pr-6 leading-relaxed">Default display currency format compiled on the Executive dashboard.</p>
                </div>
                <select className="bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880] self-start">
                  <option>USD ($) - United States Dollar</option>
                  <option>EUR (€) - Euro Currency</option>
                  <option>CHF (Fr) - Swiss Franc</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 17. AGENCY CLIENT MANAGEMENT */}
      {view === 'agency' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Agency Client Workspace Manager</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">configure client workspace fee markups and health ratios</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Markup Slider */}
            <div className="lg:col-span-5 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Client Margin Markup Slider</h3>
              <div className="mb-6">
                <div className="flex justify-between font-mono text-[10px] uppercase text-[#A8A6A1] mb-2">
                  <span>Agency Management Fee Markup</span>
                  <span className="text-[#C5A880] font-bold font-mono">+{agencyMargin}%</span>
                </div>
                <input 
                  type="range" 
                  min={0} 
                  max={30} 
                  value={agencyMargin}
                  onChange={(e) => setAgencyMargin(Number(e.target.value))}
                  className="w-full accent-[#C5A880] h-1 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-lg cursor-pointer"
                />
                <p className="font-sans text-[10px] text-[#A8A6A1] mt-4 leading-relaxed">
                  Automatically mark up client ad spend by {agencyMargin}% on all exported PDFs and client viewing subviews. Adds simulated margin revenues to agency ledger.
                </p>
              </div>

              <button
                onClick={triggerConfetti}
                className="w-full py-3 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black rounded-xs text-[10px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-98 transition-all shadow-premium"
              >
                APPLY BRAND MARKUP FEE
              </button>
            </div>

            {/* Clients Health list */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Active Client Workspace Health Ratios</h3>
              <div className="flex flex-col gap-4 font-sans text-xs">
                {[
                  { name: 'Nike Enterprise Account', spending: '$124,000/mo', roas: '3.6x', health: 'Excellent' },
                  { name: 'LVMH Luxe Target Group', spending: '$89,500/mo', roas: '3.1x', health: 'Healthy' },
                  { name: 'Athletic Parent platform', spending: '$24,000/mo', roas: '1.8x', health: 'Warning CPA high' }
                ].map((cli) => (
                  <div key={cli.name} className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-xs text-[#2A2A28] dark:text-[#ECEAE6]">{cli.name}</div>
                      <span className="font-mono text-[9px] text-[#A8A6A1] uppercase">{cli.spending} active</span>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-xs text-[#C5A880] font-bold">ROAS: {cli.roas}</div>
                      <span className={`font-mono text-[8px] uppercase font-semibold px-2 py-0.5 rounded-full inline-block mt-1 ${
                        cli.health.includes('Excellent') || cli.health.includes('Healthy') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500 animate-pulse'
                      }`}>{cli.health}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 18. WHITE LABEL SETTINGS */}
      {view === 'white-label' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">White Label Brand Settings</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">customize platform branding elements for client logins</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <h3 className="font-display font-light text-base mb-6">Client View Customizer</h3>
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* Controls */}
              <div className="flex flex-col gap-4 font-sans text-xs">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] text-[#A8A6A1] uppercase">Platform Brand Name</label>
                  <input 
                    type="text" 
                    value={wlName}
                    onChange={(e) => setWlName(e.target.value)}
                    className="w-full bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] text-[#A8A6A1] uppercase">Custom Workspace Domain URL</label>
                  <input 
                    type="text" 
                    value={wlDomain}
                    onChange={(e) => setWlDomain(e.target.value)}
                    className="w-full bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] text-[#A8A6A1] uppercase">Primary Brand layout Color (Hex)</label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      value={wlColor}
                      onChange={(e) => setWlColor(e.target.value)}
                      className="w-10 h-10 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs cursor-pointer p-0 bg-transparent"
                    />
                    <input 
                      type="text" 
                      value={wlColor}
                      onChange={(e) => setWlColor(e.target.value)}
                      className="flex-1 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] p-2.5 rounded-xs font-mono text-xs focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    setWhiteLabel({
                      brandName: wlName,
                      customDomain: wlDomain,
                      primaryColor: wlColor,
                      logoUrl: ''
                    });
                    triggerConfetti();
                  }}
                  className="px-6 py-3 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black rounded-xs text-[10px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-98 transition-all shadow-premium mt-4"
                >
                  SAVE BRAND SETTINGS
                </button>
              </div>

              {/* Preview Card */}
              <div className="border border-[#E7E5E1]/60 dark:border-[#3C3C3A]/60 bg-[#FAF9F6] dark:bg-[#121212] rounded-xs p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[8px] text-[#A8A6A1] uppercase block mb-6">Client View Preview frame</span>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <div 
                      className="w-6 h-6 rounded-xs transform rotate-45"
                      style={{ backgroundColor: wlColor }}
                    />
                    <span className="font-display font-medium text-xs uppercase tracking-wider">{wlName}</span>
                  </div>

                  <p className="font-sans text-[10px] text-[#A8A6A1] leading-relaxed">
                    Custom domain active at: <span className="font-mono font-semibold text-[#2A2A28] dark:text-[#ECEAE6]">{wlDomain}</span>
                  </p>
                </div>

                <div className="border-t border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 pt-4 mt-6 text-center font-mono text-[8px] text-[#A8A6A1] uppercase">
                  CUSTOM CLIENT CONFIGURATOR
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 19. AI FORECASTING */}
      {view === 'ai-forecasting' && (
        <div className="flex flex-col gap-8 animate-fadeIn">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-display font-light text-xl">Predictive Spend Forecasting Strategy</h2>
              <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">90-day ad spend scaling confidence curves</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-[#A8A6A1] uppercase">Spend Multiplier</span>
              <div className="flex items-center bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs px-2 py-1">
                <input 
                  type="number" 
                  step="0.1" 
                  min="0.5" 
                  max="3.0"
                  value={forecastSpendMultiplier}
                  onChange={(e) => setForecastSpendMultiplier(Number(e.target.value))}
                  className="w-12 bg-transparent text-center border-none text-xs font-mono font-bold focus:outline-none"
                />
                <span className="font-mono text-[9px] text-[#A8A6A1]">X</span>
              </div>
            </div>
          </div>

          {/* Forecasting Slider */}
          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-display font-light text-base">Media Spend Scaling Simulator</h3>
                <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider">Drag slider to scale media buy levels</p>
              </div>
              <span className="font-mono text-[10px] text-[#C5A880] font-bold font-mono">SCALING RATE: {forecastSpendMultiplier}X</span>
            </div>
            
            <input 
              type="range" 
              min={0.5} 
              max={3.0} 
              step={0.1}
              value={forecastSpendMultiplier} 
              onChange={(e) => setForecastSpendMultiplier(Number(e.target.value))}
              className="w-full accent-[#C5A880] h-1.5 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-lg cursor-pointer mb-6"
            />

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="forecastRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C5A880" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#C5A880" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#2B2B2A' : '#ECEAE6'} />
                  <XAxis dataKey="day" stroke="#A8A6A1" fontSize={9} tickLine={false} />
                  <YAxis stroke="#A8A6A1" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`]} />
                  <Area type="monotone" dataKey="revenue" stroke="#C5A880" strokeWidth={2} fillOpacity={1} fill="url(#forecastRev)" name="Forecasted Revenue yield" />
                  <Area type="monotone" dataKey="spend" stroke={isDark ? '#E5E4E7' : '#1E2D42'} strokeWidth={1} fill="none" name="Media Spend" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* 20. CONVERSION TRACKING */}
      {view === 'conversion-tracking' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Conversion Pixels Diagnostician</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">diagnostic telemetry testing for purchase event hooks</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Pixel status table */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm shadow-premium overflow-hidden">
              <table className="w-full text-left border-collapse text-xs font-sans">
                <thead>
                  <tr className="border-b border-[#E7E5E1] dark:border-[#3C3C3A] font-mono text-[9px] uppercase tracking-wider text-[#A8A6A1]">
                    <th className="p-4">Event trigger</th>
                    <th className="p-4">Delivery API</th>
                    <th className="p-4 text-right">Volume (24h)</th>
                    <th className="p-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pixelEvents.map((pe) => (
                    <tr key={pe.id} className="border-b border-[#FAF9F6] dark:border-[#2B2B2A] last:border-0 hover:bg-[#FAF9F6]/50 dark:hover:bg-[#1C1C1B]">
                      <td className="p-4 font-medium text-[#2A2A28] dark:text-[#ECEAE6]">{pe.name}</td>
                      <td className="p-4 font-mono text-[9px] text-[#A8A6A1]">{pe.type}</td>
                      <td className="p-4 text-right font-mono font-medium">{pe.volume24h.toLocaleString()}</td>
                      <td className="p-4 text-center">
                        <span className={`font-mono text-[8px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                          pe.status === 'active' 
                            ? 'bg-emerald-500/10 text-emerald-500' 
                            : pe.status === 'warning' 
                            ? 'bg-amber-500/10 text-amber-500 animate-pulse'
                            : 'bg-[#FAF9F6] dark:bg-[#3C3C3A] text-[#A8A6A1]'
                        }`}>
                          {pe.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Test Fire trigger panel */}
            <div className="lg:col-span-5 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium flex flex-col justify-between">
              <div>
                <h3 className="font-display font-light text-base mb-4">Manual Diagnostics Pixel Fire</h3>
                <p className="font-sans text-xs text-[#5C5A56] dark:text-[#A8A6A1] leading-relaxed mb-6">
                  Select a registered pixel event hook below and trigger a simulated handshake payload. The telemetry volumes will tick up immediately.
                </p>

                <div className="flex flex-col gap-3">
                  {pixelEvents.slice(0, 3).map((pe) => (
                    <button
                      key={pe.id}
                      onClick={() => {
                        triggerLiveEvent(pe.name);
                        triggerConfetti();
                      }}
                      className="w-full p-4 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:border-[#C5A880] hover:bg-[#C5A880]/5 bg-[#FAF9F6] dark:bg-[#121212] rounded-xs text-left font-mono text-xs uppercase tracking-wider flex justify-between items-center group transition-all active:scale-[0.99]"
                    >
                      <span>FIRE TEST: {pe.name.split(' ')[0]}</span>
                      <ChevronRight className="w-4 h-4 text-[#A8A6A1] group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#FAF9F6] dark:border-[#2B2B29] pt-4 mt-6 text-center font-mono text-[8px] text-[#A8A6A1] uppercase">
                diagnostics panel active
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 21. PREDICTIVE ANALYTICS */}
      {view === 'predictive' && (
        <div className="flex flex-col gap-8 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Predictive Analytics & Cohorts</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">expected customer lifetime value curves</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Cohorts grid */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <h3 className="font-display font-light text-base mb-6">Expected Cohort Revenue Projection</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[
                    { name: 'Month 1', organic: 120, paidSocial: 90, paidSearch: 180 },
                    { name: 'Month 2', organic: 240, paidSocial: 180, paidSearch: 320 },
                    { name: 'Month 3', organic: 380, paidSocial: 280, paidSearch: 480 },
                    { name: 'Month 4', organic: 490, paidSocial: 380, paidSearch: 610 },
                    { name: 'Month 5', organic: 580, paidSocial: 490, paidSearch: 740 },
                    { name: 'Month 6', organic: 680, paidSocial: 580, paidSearch: 880 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#2B2B2A' : '#ECEAE6'} />
                    <XAxis dataKey="name" stroke="#A8A6A1" fontSize={9} tickLine={false} />
                    <YAxis stroke="#A8A6A1" fontSize={9} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(value) => [`$${value} LTV`]} />
                    <Line type="monotone" dataKey="organic" stroke="#7C8D80" strokeWidth={2} dot={false} name="SEO Cohort LTV" />
                    <Line type="monotone" dataKey="paidSocial" stroke="#C5A880" strokeWidth={2} dot={false} name="Social Ad Cohort LTV" />
                    <Line type="monotone" dataKey="paidSearch" stroke="#1E2D42" strokeWidth={2} dot={false} name="Search Ad Cohort LTV" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* CLV indicators */}
            <div className="lg:col-span-5 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium flex flex-col justify-between">
              <div>
                <h3 className="font-display font-light text-base mb-6">Blended Retention Indices</h3>
                <div className="flex flex-col gap-4 font-sans text-xs">
                  <div className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                    <span className="font-mono text-[9px] text-[#A8A6A1] uppercase block">Expected Blended CLV</span>
                    <div className="font-display text-lg font-light mt-1 text-[#2A2A28] dark:text-[#ECEAE6]">$482.40</div>
                  </div>
                  <div className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                    <span className="font-mono text-[9px] text-[#A8A6A1] uppercase block">Average Cohort Churn rate</span>
                    <div className="font-display text-lg font-light mt-1 text-[#C5A880]">2.82% / mo</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#FAF9F6] dark:border-[#2B2B2A] pt-4 mt-6 text-center font-mono text-[8px] text-[#A8A6A1] uppercase">
                predictive engine calibrators stable
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 22. TRAFFIC SOURCES */}
      {view === 'traffic' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Traffic UTM Campaign breakdowns</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">utm source click ledger search</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm shadow-premium overflow-hidden">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="border-b border-[#E7E5E1] dark:border-[#3C3C3A] font-mono text-[9px] uppercase tracking-wider text-[#A8A6A1]">
                  <th className="p-4">UTM Source</th>
                  <th className="p-4">UTM Medium</th>
                  <th className="p-4">UTM Campaign</th>
                  <th className="p-4 text-right">Click Sessions</th>
                  <th className="p-4 text-right">Bounce Rate</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { src: 'facebook', med: 'cpc', camp: 'eu_retargeting_core', clicks: 12450, bounce: '24.2%' },
                  { src: 'google', med: 'cpc', camp: 'pmax_smart_shopping', clicks: 54100, bounce: '18.8%' },
                  { src: 'tiktok', med: 'spark', camp: 'tofu_aesthetic_spark', clicks: 81200, bounce: '38.4%' },
                  { src: 'pinterest', med: 'pin', camp: 'eu_interior_design', clicks: 14800, bounce: '22.1%' }
                ].map((utm, idx) => (
                  <tr key={idx} className="border-b border-[#FAF9F6] dark:border-[#2B2B2A] last:border-0 hover:bg-[#FAF9F6]/50 dark:hover:bg-[#1C1C1B]">
                    <td className="p-4 font-mono font-medium text-[#2A2A28] dark:text-[#ECEAE6]">{utm.src}</td>
                    <td className="p-4 font-mono text-[10px] text-[#A8A6A1]">{utm.med}</td>
                    <td className="p-4">{utm.camp}</td>
                    <td className="p-4 text-right font-mono">{utm.clicks.toLocaleString()}</td>
                    <td className="p-4 text-right font-mono">{utm.bounce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 23. REVENUE INTELLIGENCE */}
      {view === 'revenue' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Revenue Blended CAC Ledger</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">blended checkout average order value indices</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">Blended Acquisition Cost (CAC)</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl">${(blendedMetrics.spend / blendedMetrics.conversions || 34.5).toFixed(2)}</span>
                <span className="font-mono text-[9px] text-emerald-500">-4.8%</span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">Average Order Value (AOV)</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl">$124.50</span>
                <span className="font-mono text-[9px] text-emerald-500">+8.2%</span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">LTV : CAC ratio</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl text-[#C5A880]">4.2x</span>
                <span className="font-mono text-[9px] text-emerald-500">Stable</span>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
              <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-widest block">Shopify MRR</span>
              <div className="flex justify-between items-end mt-2">
                <span className="font-display font-light text-2xl">$245,000</span>
                <span className="font-mono text-[9px] text-emerald-500">+11.2%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 24. LIVE ACTIVITY STREAM */}
      {view === 'live-stream' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Geographical Activity Stream</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">real-time purchase geographical conversions pulse</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-6 shadow-premium">
            <h3 className="font-display font-light text-base mb-6">Sales Map Logs</h3>
            <div className="flex flex-col gap-3 font-mono text-[10px] max-h-[350px] overflow-y-auto pr-2 no-scrollbar">
              {activities.map((act) => (
                <div key={act.id} className="p-3 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span className="text-[#A8A6A1]">[{act.time}]</span>
                    <span className="text-[#2A2A28] dark:text-[#ECEAE6]">{act.message}</span>
                  </div>
                  {act.amount && (
                    <span className="font-display font-semibold text-emerald-500">+${act.amount}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 25. COMMAND CENTER */}
      {view === 'command-center' && (
        <div className="fixed inset-0 z-50 bg-[#121212] text-[#ECEAE6] p-8 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center border-b border-[#3C3C3A]/40 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <Laptop className="w-5 h-5 text-[#C5A880]" />
              <span className="font-display font-light text-base uppercase tracking-widest">Aether command Center // projection view</span>
            </div>
            <button 
              onClick={() => onNavigate('overview')}
              className="px-4 py-2 border border-[#3C3C3A] hover:bg-[#1C1C1B] rounded-xs font-mono text-[9px] uppercase tracking-widest"
            >
              EXIT PROJECTION
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 mb-6">
            {/* Blended stats */}
            <div className="bg-[#1C1C1B] border border-[#3C3C3A]/40 rounded-xs p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-widest block">BLENDED MEDIA BUDGETS</span>
                <div className="font-display font-light text-4xl mt-3 text-white">${blendedMetrics.spend.toLocaleString()}</div>
              </div>
              <div className="font-mono text-[8px] text-emerald-500 uppercase tracking-widest flex items-center gap-1 mt-4">
                <ArrowUpRight className="w-3.5 h-3.5" /> Handshakes stable // 9 connected
              </div>
            </div>

            <div className="bg-[#1C1C1B] border border-[#3C3C3A]/40 rounded-xs p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-widest block">RECONCILED COHORT SALES</span>
                <div className="font-display font-light text-4xl mt-3 text-white">${blendedMetrics.revenue.toLocaleString()}</div>
              </div>
              <div className="font-mono text-[8px] text-emerald-500 uppercase tracking-widest flex items-center gap-1 mt-4">
                <ArrowUpRight className="w-3.5 h-3.5" /> +12.8% vs previous interval
              </div>
            </div>

            <div className="bg-[#1C1C1B] border border-[#3C3C3A]/40 rounded-xs p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-widest block">UNIFIED BLENDED ROAS</span>
                <div className="font-display font-light text-4xl mt-3 text-[#C5A880]">{blendedMetrics.roas.toFixed(2)}x</div>
              </div>
              <div className="font-mono text-[8px] text-emerald-500 uppercase tracking-widest flex items-center gap-1 mt-4">
                <ArrowUpRight className="w-3.5 h-3.5" /> MER tracking: {blendedMetrics.mer.toFixed(2)}x
              </div>
            </div>

            {/* Active geo ticker */}
            <div className="bg-[#1C1C1B] border border-[#3C3C3A]/40 rounded-xs p-6 flex flex-col justify-between">
              <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-widest block mb-4">GEOGRAPHICAL TICKERS</span>
              <div className="flex flex-col gap-3 font-mono text-[9px] max-h-[140px] overflow-y-auto no-scrollbar">
                {activities.slice(0, 3).map((act) => (
                  <div key={act.id} className="border-b border-[#2B2B2A] pb-2 last:border-0 flex justify-between items-center text-[#A8A6A1]">
                    <span className="truncate">{act.message}</span>
                    {act.amount && <span className="text-[#C5A880] ml-2 font-bold">${act.amount}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center border-t border-[#3C3C3A]/40 pt-4 font-mono text-[8px] text-[#A8A6A1] uppercase tracking-wider">
            <span>© 2026 AETHER LABS INC. SWISS PROJECTION GRAPH RULES COMPLIED WITH.</span>
            <span>SYSTEM ENCRYPTED // WEBGPU CORE</span>
          </div>
        </div>
      )}

      {/* 26. MOBILE PREVIEW MODE */}
      {view === 'mobile-preview' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div>
            <h2 className="font-display font-light text-xl">Interactive Smartphone Preview Simulator</h2>
            <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider mt-1">floating simulator displaying responsive vertical dashboard layout</p>
          </div>

          <div className="flex justify-center items-center py-6">
            {/* Phone Shell */}
            <div className="relative w-[320px] h-[640px] bg-black border-4 border-slate-800 rounded-[32px] overflow-hidden shadow-2xl p-3 flex flex-col">
              
              {/* Phone Speaker Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-900 rounded-full z-10 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              </div>

              {/* Screen Content Wrapper */}
              <div className="flex-1 bg-[#FAF9F6] dark:bg-[#121212] rounded-[22px] p-4 flex flex-col overflow-y-auto no-scrollbar select-none pt-8">
                
                {/* Mobile Header */}
                <div className="flex justify-between items-center mb-6">
                  <span className="font-display font-bold text-xs">AETHER</span>
                  <div className="w-5 h-5 rounded-full bg-[#C5A880]/15 flex items-center justify-center font-mono text-[8px] text-[#C5A880] font-bold">
                    A
                  </div>
                </div>

                {/* Mobile Cards */}
                <div className="flex flex-col gap-4">
                  <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs p-4 shadow-premium">
                    <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-wider block">Blended Ad Spend</span>
                    <span className="font-display font-light text-xl mt-1 block">${blendedMetrics.spend.toLocaleString()}</span>
                  </div>
                  <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs p-4 shadow-premium">
                    <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-wider block">Shopify Sales</span>
                    <span className="font-display font-light text-xl mt-1 block">${blendedMetrics.revenue.toLocaleString()}</span>
                  </div>
                  <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs p-4 shadow-premium">
                    <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-wider block">Blended ROAS</span>
                    <span className="font-display font-light text-xl text-[#C5A880] mt-1 block">{blendedMetrics.roas.toFixed(2)}x</span>
                  </div>
                </div>

                {/* Mobile Ticker */}
                <h4 className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-wider mt-6 mb-3">Live Geo conversion Stream</h4>
                <div className="flex flex-col gap-2 font-sans text-[10px]">
                  {activities.slice(0, 3).map((act) => (
                    <div key={act.id} className="p-2 border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs bg-white dark:bg-[#1E1E1D]">
                      {act.message.split(':')[0]}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
