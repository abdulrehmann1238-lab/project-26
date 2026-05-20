import React, { useState, useEffect } from 'react';
import { 
  BarChart2, Columns, Settings, Sliders, Users, AlertTriangle, Link2, 
  HelpCircle, RefreshCw, Cpu, Moon, Sun, Search, Bell, ChevronDown, 
  Layers, Map, Smartphone, LogOut, ShieldAlert, Compass, CheckCircle2, ChevronRight, Terminal, User, Laptop
} from 'lucide-react';
import { useMockData } from '../hooks/useMockData';
import type { ActiveView } from '../types/dashboard';
import { SubViews } from './views/SubViews';
import { CommandPalette } from './CommandPalette';

interface DashboardShellProps {
  onLogout: () => void;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({ onLogout }) => {
  const {
    isDark, toggleTheme, workspace, setWorkspace, campaigns, insights, 
    alerts, activities, integrations, whiteLabel, isSyncingAll, syncAllCampaigns, 
    blendedMetrics
  } = useMockData();

  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  // Keyboard shortcut listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const menuGroups = [
    {
      title: 'Telemetry Core',
      items: [
        { id: 'overview', name: 'Executive Overview', icon: BarChart2 },
        { id: 'campaigns', name: 'Campaign Analytics', icon: Columns },
        { id: 'attribution', name: 'Attribution Model Matrix', icon: Compass },
        { id: 'ai-insights', name: 'AI Insights Feed', icon: Cpu }
      ]
    },
    {
      title: 'Analytics & ROAS',
      items: [
        { id: 'budget-allocation', name: 'Budget Sliders', icon: Sliders },
        { id: 'audience', name: 'Audience Intelligence', icon: Users },
        { id: 'creative', name: 'Creative performance', icon: Layers },
        { id: 'roas-heatmap', name: 'ROAS Heatmaps', icon: Map },
        { id: 'funnel', name: 'Funnel analytics', icon: Columns }
      ]
    },
    {
      title: 'Controls & Tickers',
      items: [
        { id: 'real-time', name: 'Real-time telemetry', icon: RefreshCw },
        { id: 'reports', name: 'Automated Reports', icon: Columns },
        { id: 'team', name: 'Team Collaboration', icon: Users },
        { id: 'alerts', name: 'Alerts Center', icon: ShieldAlert }
      ]
    },
    {
      title: 'Administration',
      items: [
        { id: 'integrations', name: 'Ecosystem APIs', icon: Link2 },
        { id: 'billing', name: 'Billing slider', icon: BarChart2 },
        { id: 'settings', name: 'General Settings', icon: Settings },
        { id: 'agency', name: 'Agency margin markup', icon: Sliders },
        { id: 'white-label', name: 'White label Brand settings', icon: Settings }
      ]
    },
    {
      title: 'Specialty Labs',
      items: [
        { id: 'ai-forecasting', name: 'AI forecasting spent', icon: Cpu },
        { id: 'conversion-tracking', name: 'Pixel event Diagnostic', icon: Terminal },
        { id: 'predictive', name: 'Predictive CLV cohorts', icon: Compass },
        { id: 'traffic', name: 'Traffic UTM clicks', icon: Compass },
        { id: 'revenue', name: 'Revenue blended CAC', icon: BarChart2 },
        { id: 'live-stream', name: 'Geographical sales activity', icon: Map },
        { id: 'command-center', name: 'Full-screen Projection', icon: Laptop },
        { id: 'mobile-preview', name: 'Mobile phone preview', icon: Smartphone }
      ]
    }
  ];

  const handleCommandSelect = (viewId: ActiveView) => {
    if (viewId === 'command-center') {
      setActiveView('command-center');
    } else {
      setActiveView(viewId);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2A2A28] dark:bg-[#121212] dark:text-[#ECEAE6] flex transition-colors duration-500 font-sans telemetry-grid">
      
      {/* 1. LEFT SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-[#E7E5E1] dark:border-[#3C3C3A] bg-white dark:bg-[#1E1E1D] flex flex-col justify-between select-none shrink-0">
        
        {/* Sidebar Header */}
        <div className="p-6 flex flex-col gap-4 border-b border-[#FAF9F6] dark:border-[#2B2B2A]">
          {/* Logo Frame */}
          <div className="flex items-center gap-3">
            <div 
              className="w-7 h-7 rounded-xs flex items-center justify-center transform rotate-45 transition-colors"
              style={{ backgroundColor: whiteLabel.primaryColor || '#C5A880' }}
            >
              <div className="w-2.5 h-2.5 bg-[#FAF9F6] dark:bg-[#121212] rounded-xs" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-light text-sm tracking-[0.2em] uppercase leading-none">{whiteLabel.brandName}</span>
              <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-widest mt-1">SaaS telemetry</span>
            </div>
          </div>
        </div>

        {/* Scrollable Navigation Sidebar lists */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 no-scrollbar">
          {menuGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-1">
              <span className="px-3 font-mono text-[8px] uppercase tracking-widest text-[#A8A6A1] mb-2 font-bold">
                {group.title}
              </span>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id as ActiveView)}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-xs flex items-center gap-3 transition-colors ${
                      isActive 
                        ? 'bg-[#C5A880]/15 text-[#C5A880]' 
                        : 'hover:bg-[#FAF9F6] dark:hover:bg-[#1C1C1B] text-[#5C5A56] dark:text-[#A8A6A1] hover:text-[#2A2A28] dark:hover:text-[#ECEAE6]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-[#FAF9F6] dark:border-[#2B2B2A] flex flex-col gap-2">
          <button
            onClick={onLogout}
            className="w-full py-2.5 hover:bg-[#FAF9F6] dark:hover:bg-[#1C1C1B] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs text-[9px] font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>DISCONNECT API</span>
          </button>
        </div>
      </aside>

      {/* 2. PRIMARY CONTENT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Global Dashboard Header */}
        <header className="h-20 border-b border-[#E7E5E1] dark:border-[#3C3C3A] bg-white/80 dark:bg-[#1E1E1D]/80 backdrop-filter backdrop-blur-md px-8 flex justify-between items-center z-10 sticky top-0">
          
          {/* Left Header Info (Workspace selector) */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <button 
                onClick={() => setIsWorkspaceDropdownOpen(!isWorkspaceDropdownOpen)}
                className="flex items-center gap-2 text-xs font-display font-medium text-[#2A2A28] dark:text-[#ECEAE6] hover:text-[#C5A880] transition-colors"
              >
                <Layers className="w-4 h-4 text-[#C5A880]" />
                <span className="uppercase tracking-wider">{workspace}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#A8A6A1]" />
              </button>

              {/* Workspace select dropdown list */}
              {isWorkspaceDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsWorkspaceDropdownOpen(false)} />
                  <div className="absolute top-8 left-0 z-20 w-56 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-2 shadow-2xl flex flex-col gap-1 font-sans text-xs">
                    {['Aether Growth Agency', 'Nike Enterprise', 'LVMH Luxe Campaign'].map((ws) => (
                      <button
                        key={ws}
                        onClick={() => {
                          setWorkspace(ws);
                          setIsWorkspaceDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xs hover:bg-[#FAF9F6] dark:hover:bg-[#121212] ${
                          workspace === ws ? 'text-[#C5A880] font-semibold' : ''
                        }`}
                      >
                        {ws}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Syncing button */}
            <button
              onClick={syncAllCampaigns}
              disabled={isSyncingAll}
              className="p-2 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs hover:bg-[#FAF9F6] dark:hover:bg-[#121212] transition-colors disabled:opacity-50 shrink-0"
              title="Sync All Ad Platforms APIs"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#A8A6A1] ${isSyncingAll ? 'animate-spin text-[#C5A880]' : ''}`} />
            </button>
          </div>

          {/* Right Header Navigation Controls */}
          <div className="flex items-center gap-4">
            
            {/* Quick Search Ctrl+K Clicker */}
            <button 
              onClick={() => setIsCommandOpen(true)}
              className="hidden lg:flex items-center gap-3 px-3 py-2 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs text-[10px] font-mono text-[#A8A6A1] tracking-wider uppercase shadow-premium hover:border-[#C5A880] transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>SEARCH CHANNELS</span>
              <span className="px-1.5 py-0.5 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs text-[8px]">⌘K</span>
            </button>

            {/* Dark/Light mode theme slider */}
            <button 
              onClick={toggleTheme}
              className="p-2 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs hover:bg-[#FAF9F6] dark:hover:bg-[#121212] transition-colors"
              title="Toggle Dark/Light Premium Theme"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
            </button>

            {/* Notifications Alert Drawer indicator */}
            <button 
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="p-2 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs hover:bg-[#FAF9F6] dark:hover:bg-[#121212] transition-colors relative"
            >
              <Bell className="w-3.5 h-3.5 text-[#A8A6A1]" />
              {insights.filter(ins => !ins.applied).length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#C5A880]" />
              )}
            </button>

            {/* Profiles Switched Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-full hover:border-[#C5A880] transition-colors shrink-0"
              >
                <div className="w-6 h-6 rounded-full bg-[#C5A880] text-black font-bold flex items-center justify-center text-[10px] uppercase font-mono">
                  AS
                </div>
              </button>

              {/* Profile Switched dropdown list */}
              {isProfileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsProfileDropdownOpen(false)} />
                  <div className="absolute top-10 right-0 z-20 w-48 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-2 shadow-2xl flex flex-col gap-1 font-sans text-xs">
                    <div className="px-3 py-2 border-b border-[#FAF9F6] dark:border-[#2B2B2A] font-mono text-[9px] text-[#A8A6A1] uppercase">
                      ACTIVE OPERATOR: AS
                    </div>
                    <button
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="w-full text-left px-3 py-2 rounded-xs hover:bg-[#FAF9F6] dark:hover:bg-[#121212] flex items-center gap-2"
                    >
                      <User className="w-3.5 h-3.5 text-[#A8A6A1]" />
                      <span>Adrian Sterling</span>
                    </button>
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-3 py-2 rounded-xs hover:bg-[#FAF9F6] dark:hover:bg-[#121212] text-rose-500 border-t border-[#FAF9F6] dark:border-[#2B2B2A] flex items-center gap-2 mt-1"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Disconnect Session</span>
                    </button>
                  </div>
                </>
              )}
            </div>

          </div>
        </header>

        {/* Dynamic page renderer container */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          
          {/* Syncing indicator overlay when syncing */}
          {isSyncingAll && (
            <div className="absolute top-4 right-4 z-20 bg-white dark:bg-[#1E1E1D] border border-[#C5A880] shadow-2xl px-4 py-2.5 rounded-xs flex items-center gap-3 font-mono text-[10px] uppercase text-[#C5A880] animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Verifying Handshakes API Ticks...</span>
            </div>
          )}

          <SubViews view={activeView} onNavigate={(v) => setActiveView(v)} />
        </main>
      </div>

      {/* 3. NOTIFICATION DRAWER SIDEBAR SLIDER */}
      {isNotificationOpen && (
        <>
          <div className="fixed inset-0 z-30 bg-black/20" onClick={() => setIsNotificationOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-[#1E1E1D] border-l border-[#E7E5E1] dark:border-[#3C3C3A] z-40 p-6 flex flex-col justify-between shadow-2xl select-none animate-slideLeft">
            
            <div>
              <div className="flex justify-between items-center border-b border-[#FAF9F6] dark:border-[#2B2B2A] pb-4 mb-6">
                <div>
                  <h3 className="font-display font-medium text-sm">Dynamic Alerts & Insights</h3>
                  <p className="font-mono text-[8px] text-[#A8A6A1] uppercase mt-1">ledger updates index</p>
                </div>
                <button 
                  onClick={() => setIsNotificationOpen(false)}
                  className="font-mono text-[9px] text-[#A8A6A1] hover:text-[#2A2A28] dark:hover:text-white uppercase"
                >
                  Close
                </button>
              </div>

              {/* Alerts list */}
              <div className="flex flex-col gap-4 max-h-[480px] overflow-y-auto no-scrollbar">
                <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-widest font-bold">Unapplied AI strategy</span>
                {insights.filter(ins => !ins.applied).map((ins) => (
                  <div key={ins.id} className="p-3 bg-[#C5A880]/5 border border-[#C5A880]/20 rounded-xs flex flex-col gap-2">
                    <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-[#C5A880]">
                      <span>{ins.platform} Ads</span>
                      <span className="font-bold">{ins.impact}</span>
                    </div>
                    <p className="font-sans text-[10px] leading-relaxed text-[#5C5A56] dark:text-[#A8A6A1]">{ins.title}</p>
                    <button
                      onClick={() => {
                        setActiveView('ai-insights');
                        setIsNotificationOpen(false);
                      }}
                      className="text-[9px] font-mono text-[#C5A880] uppercase hover:underline self-start flex items-center gap-1 mt-1"
                    >
                      <span>Manage Strategy</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                <span className="font-mono text-[8px] text-[#A8A6A1] uppercase tracking-widest font-bold mt-4">Active Alert Thresholds</span>
                {alerts.filter(a => a.status === 'triggered').map((a) => (
                  <div key={a.id} className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-xs flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span className="font-display font-medium text-[10px] text-rose-500">{a.metric}</span>
                    </div>
                    <p className="font-sans text-[10px] text-[#A8A6A1] leading-relaxed">
                      Channel {a.channel} value: {a.currentValue} exceeds {a.threshold}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#FAF9F6] dark:border-[#2B2B2A] pt-4 font-mono text-[8px] text-[#A8A6A1] uppercase tracking-wider">
              Verification Ledgers Stable
            </div>

          </div>
        </>
      )}

      {/* 4. COMMAND PALETTE OVERLAY */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectView={handleCommandSelect}
      />

    </div>
  );
};
