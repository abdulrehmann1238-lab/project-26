import React, { useState, useEffect, useRef } from 'react';
import { Search, Hash, ArrowUp, ArrowDown, CornerDownLeft } from 'lucide-react';
import type { ActiveView } from '../types/dashboard';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectView: (view: ActiveView) => void;
}

interface CommandItem {
  id: ActiveView;
  title: string;
  category: 'Telemetry Core' | 'Analytics & ROAS' | 'Controls & Tickers' | 'Administration & Customization' | 'Specialty Modes';
  desc: string;
}

const commands: CommandItem[] = [
  { id: 'overview', title: 'Executive Overview', category: 'Telemetry Core', desc: 'Consolidated high-level agency analytics card deck' },
  { id: 'campaigns', title: 'Campaign Analytics', category: 'Telemetry Core', desc: 'Detailed media buying data grid of active ads' },
  { id: 'attribution', title: 'Cross-Platform Attribution', category: 'Telemetry Core', desc: 'Multi-touch models verification matrix (Time Decay, etc.)' },
  { id: 'ai-insights', title: 'AI Insights Recommendations', category: 'Telemetry Core', desc: 'Active smart recommendations and budget alerts' },
  
  { id: 'budget-allocation', title: 'Budget Allocation Slider', category: 'Analytics & ROAS', desc: 'Interactive real-time spend reallocation sliders' },
  { id: 'audience', title: 'Audience Intelligence', category: 'Analytics & ROAS', desc: 'Demographic radial rings and cohort lifetime value index' },
  { id: 'creative', title: 'Creative Performance Suite', category: 'Analytics & ROAS', desc: 'Media gallery sorted by hook rates, thumb-stops, and ROAS' },
  { id: 'roas-heatmap', title: 'ROAS Conversion Heatmap', category: 'Analytics & ROAS', desc: 'Grid breakdown of purchase frequency by day and hour' },
  { id: 'funnel', title: 'Funnel Analytics Progression', category: 'Analytics & ROAS', desc: 'Interactive conversion pipeline dropoff charts' },
  
  { id: 'real-time', title: 'Real-Time Telemetry Monitor', category: 'Controls & Tickers', desc: 'Continuous stream of pixel logs and sales actions' },
  { id: 'reports', title: 'Automated Report Builder', category: 'Controls & Tickers', desc: 'Scheduled exports and live PDF generation ticks' },
  { id: 'team', title: 'Team Collaboration Control', category: 'Controls & Tickers', desc: 'Active accounts, workspace permissions, and audit logs' },
  { id: 'alerts', title: 'Threshold Alerts Center', category: 'Controls & Tickers', desc: 'Configure SMS or Slack notifications for ad fatigue' },
  
  { id: 'integrations', title: 'Ecosystem API Connectors', category: 'Administration & Customization', desc: 'Connection matrix for Meta, Shopify, Outbrain, etc.' },
  { id: 'billing', title: 'Billing Ledger & Invoice Slider', category: 'Administration & Customization', desc: 'Interactive tiering selectors and PDF export lists' },
  { id: 'settings', title: 'General System Settings', category: 'Administration & Customization', desc: 'Currency controls and window defaults configuration' },
  { id: 'agency', title: 'Agency Client Management', category: 'Administration & Customization', desc: 'Workspace margin multiplier and client health scores' },
  { id: 'white-label', title: 'White Label Brand Customizer', category: 'Administration & Customization', desc: 'Upload brand logo, primary colors, and custom domains' },
  
  { id: 'ai-forecasting', title: 'Predictive Spend Forecasting', category: 'Specialty Modes', desc: '90-day spend scaling confidence curves chart' },
  { id: 'conversion-tracking', title: 'Conversion Pixel Tracker', category: 'Specialty Modes', desc: 'Diagnostic testing logs for purchase and registration triggers' },
  { id: 'predictive', title: 'Predictive Analytics Cohorts', category: 'Specialty Modes', desc: 'Customer lifetime value curves and retention forecasts' },
  { id: 'traffic', title: 'Traffic Sources Breakdown', category: 'Specialty Modes', desc: 'UTM Campaign parameters and search tables' },
  { id: 'revenue', title: 'Revenue Blended CAC Ledger', category: 'Specialty Modes', desc: 'ARR, AOV, blended acquisition ratios, and margins' },
  { id: 'live-stream', title: 'Geographical Sales Activity Stream', category: 'Specialty Modes', desc: 'Real-time sales geographical tick ticker' },
  { id: 'command-center', title: 'High-Density Command Center', category: 'Specialty Modes', desc: 'Full-screen war room dual monitor display' },
  { id: 'mobile-preview', title: 'Interactive Mobile Phone Preview', category: 'Specialty Modes', desc: 'Floating side-by-side active mobile frame simulator' }
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onSelectView }) => {
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const filteredCommands = commands.filter(cmd =>
    cmd.title.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase()) ||
    cmd.desc.toLowerCase().includes(search.toLowerCase())
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[activeIndex]) {
          onSelectView(filteredCommands[activeIndex].id);
          onClose();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, filteredCommands, onClose, onSelectView]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#121212]/50 backdrop-blur-xs flex items-start justify-center pt-24 px-4">
      {/* Click Outside overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Palette Container */}
      <div 
        ref={containerRef}
        className="w-full max-w-xl bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm shadow-2xl relative z-10 overflow-hidden"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-[#E7E5E1] dark:border-[#3C3C3A]">
          <Search className="w-5 h-5 text-[#A8A6A1] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type page name or metrics query (e.g. 'attributions')..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(0);
            }}
            className="w-full bg-transparent border-none text-xs font-mono placeholder-[#A8A6A1] focus:outline-none text-[#2A2A28] dark:text-[#ECEAE6]"
          />
          <span className="font-mono text-[9px] text-[#A8A6A1] border border-[#E7E5E1] dark:border-[#3C3C3A] px-2 py-0.5 rounded-xs">
            ESC
          </span>
        </div>

        {/* Commands List Scrollbox */}
        <div className="max-h-[340px] overflow-y-auto p-2 flex flex-col gap-1">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={cmd.id}
                  onClick={() => {
                    onSelectView(cmd.id);
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xs flex justify-between items-center transition-colors ${
                    isActive 
                      ? 'bg-[#C5A880]/15 text-[#C5A880]' 
                      : 'hover:bg-[#FAF9F6] dark:hover:bg-[#121212]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Hash className="w-4 h-4 text-[#A8A6A1] mt-0.5 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-medium text-xs text-[#2A2A28] dark:text-[#ECEAE6]">{cmd.title}</span>
                        <span className="font-mono text-[8px] uppercase px-1.5 py-0.5 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs text-[#A8A6A1]">
                          {cmd.category}
                        </span>
                      </div>
                      <p className="font-sans text-[10px] text-[#A8A6A1] mt-0.5">{cmd.desc}</p>
                    </div>
                  </div>

                  {isActive && (
                    <CornerDownLeft className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                  )}
                </button>
              );
            })
          ) : (
            <div className="py-12 text-center font-mono text-[10px] text-[#A8A6A1] uppercase">
              No matching ad telemetry layers found.
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="bg-[#FAF9F6] dark:bg-[#121212] border-t border-[#E7E5E1] dark:border-[#3C3C3A] px-4 py-3 flex justify-between items-center font-mono text-[9px] text-[#A8A6A1] uppercase">
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <ArrowUp className="w-3 h-3" />
              <ArrowDown className="w-3 h-3" />
              to navigate
            </span>
            <span className="flex items-center gap-1">
              <CornerDownLeft className="w-3 h-3" />
              to select
            </span>
          </div>
          <div>AGGREGATED API SYSTEMS SEARCH ACTIVE</div>
        </div>
      </div>
    </div>
  );
};
