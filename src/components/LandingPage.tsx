import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Layers, Shield, Sparkles, RefreshCw, BarChart2, Check, ExternalLink } from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const [forecastSpend, setForecastSpend] = useState(80000);
  const [activeModel, setActiveModel] = useState<'linear' | 'decay' | 'last'>('decay');

  const platforms = [
    { name: 'Meta Ads', desc: 'Social Intent Engine', color: 'bg-[#1877F2]/10 text-[#1877F2]' },
    { name: 'Google Ads', desc: 'Direct Search Telemetry', color: 'bg-[#EA4335]/10 text-[#EA4335]' },
    { name: 'TikTok Ads', desc: 'High-Attention Velocity', color: 'bg-[#000000]/10 text-[#000000] dark:bg-white/10 dark:text-white' },
    { name: 'LinkedIn Ads', desc: 'Enterprise B2B Graph', color: 'bg-[#0A66C2]/10 text-[#0A66C2]' },
    { name: 'Shopify API', desc: 'Real-Time Ledger Stream', color: 'bg-[#96BF48]/10 text-[#96BF48]' },
    { name: 'Stripe API', desc: 'Blended MRR / LTV Log', color: 'bg-[#635BFF]/10 text-[#635BFF]' },
    { name: 'Pinterest Ads', desc: 'Visual Aspirational intent', color: 'bg-[#E60023]/10 text-[#E60023]' },
    { name: 'Taboola Core', desc: 'Native Discovery Widget', color: 'bg-[#005A9C]/10 text-[#005A9C]' },
  ];

  // Simulated Attribution Flow Ratios
  const attributionData = {
    decay: { meta: '34%', google: '46%', shopify: '92.4%', trust: 'High' },
    linear: { meta: '42%', google: '38%', shopify: '89.1%', trust: 'Medium' },
    last: { meta: '22%', google: '62%', shopify: '95.6%', trust: 'Low (Mismatched)' }
  };

  const currentAttr = attributionData[activeModel];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2A2A28] dark:bg-[#121212] dark:text-[#ECEAE6] transition-colors duration-500 font-sans telemetry-grid">
      {/* Top Floating Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E7E5E1]/60 dark:border-[#3C3C3A]/40 bg-[#FAF9F6]/80 dark:bg-[#121212]/80 backdrop-filter backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-[#2A2A28] dark:border-[#ECEAE6] rounded-xs flex items-center justify-center transform rotate-45 bg-[#2A2A28] dark:bg-[#ECEAE6]">
              <div className="w-2.5 h-2.5 bg-[#C5A880] rounded-xs" />
            </div>
            <span className="font-display font-light text-xl tracking-[0.2em] uppercase">AETHER</span>
          </div>

          {/* Nav items */}
          <nav className="hidden md:flex gap-10 text-[11px] font-mono tracking-widest uppercase text-[#5C5A56] dark:text-[#A8A6A1]">
            <a href="#platform" className="hover:text-[#2A2A28] dark:hover:text-[#ECEAE6] transition-colors">ATTRIBUTION</a>
            <a href="#forecast" className="hover:text-[#2A2A28] dark:hover:text-[#ECEAE6] transition-colors">AI SCALING</a>
            <a href="#pricing" className="hover:text-[#2A2A28] dark:hover:text-[#ECEAE6] transition-colors">PRICING</a>
          </nav>

          {/* Button */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onEnterApp}
              className="px-6 py-2.5 bg-[#2A2A28] text-[#FAF9F6] dark:bg-[#ECEAE6] dark:text-[#121212] rounded-xs text-[11px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-95 transition-all shadow-premium"
            >
              LAUNCH PORTAL
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 md:py-36 flex flex-col items-center text-center">
        {/* Floating badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 px-4 py-1.5 border border-[#C5A880]/30 rounded-full bg-[#C5A880]/5 text-[#C5A880] text-[10px] font-mono tracking-widest uppercase flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>INVESTOR DEMO PROJECTION ACTIVE</span>
        </motion.div>

        {/* Large Elegant Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-extralight text-4xl md:text-7xl leading-tight tracking-tight max-w-4xl mb-8"
        >
          Quiet Luxury in <span className="font-light italic text-[#C5A880]">Aggregated</span> Advertising Intelligence.
        </motion.h2>

        {/* Supporting subtext */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-[#5C5A56] dark:text-[#A8A6A1] text-sm md:text-lg max-w-2xl leading-relaxed mb-12"
        >
          A highly refined multi-API analytics platform. Aggregate Meta, Google, TikTok, Shopify, and Stripe into a single Swiss-designed telemetry dashboard.
        </motion.p>

        {/* CTA triggers */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <button 
            onClick={onEnterApp}
            className="group px-8 py-4 bg-[#2A2A28] text-[#FAF9F6] dark:bg-[#ECEAE6] dark:text-[#121212] rounded-xs text-[11px] font-mono tracking-widest uppercase hover:opacity-90 active:scale-95 transition-all shadow-premium flex items-center gap-2"
          >
            ENTER THE DEMO SYSTEM
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a 
            href="#pricing"
            className="px-8 py-4 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-[#E7E5E1]/20 dark:hover:bg-[#3C3C3A]/20 rounded-xs text-[11px] font-mono tracking-widest uppercase transition-all"
          >
            VIEW ACQUISITION COST
          </a>
        </motion.div>
      </section>

      {/* Interactive Platform Attribution Section */}
      <section id="platform" className="border-t border-[#E7E5E1]/50 dark:border-[#3C3C3A]/30 py-24 bg-[#F6F5F3]/50 dark:bg-[#1A1A19]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side text */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="px-3 py-1 border border-[#C5A880]/30 rounded-xs bg-[#C5A880]/5 text-[#C5A880] text-[9px] font-mono tracking-widest uppercase mb-4">
                ATTRIBUTION MODELING
              </div>
              <h3 className="font-display font-light text-3xl md:text-4xl tracking-tight leading-tight mb-6">
                Simulated Multi-Touch Attributions
              </h3>
              <p className="font-sans text-[#5C5A56] dark:text-[#A8A6A1] text-sm leading-relaxed mb-8">
                Ad platforms often claim credit for the same sale. Our mathematical attribution engine reconciles Meta Click events with GA4 sessions and Stripe charges to output absolute truth.
              </p>

              {/* Attribution selectors */}
              <div className="flex flex-col gap-3 w-full">
                {(['decay', 'linear', 'last'] as const).map((model) => (
                  <button
                    key={model}
                    onClick={() => setActiveModel(model)}
                    className={`text-left px-5 py-4 border transition-all rounded-xs flex justify-between items-center ${
                      activeModel === model 
                        ? 'border-[#C5A880] bg-[#C5A880]/5 text-[#C5A880]' 
                        : 'border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-white dark:hover:bg-[#1E1E1D]'
                    }`}
                  >
                    <span className="font-mono text-xs uppercase tracking-wider">{model === 'decay' ? 'Time Decay (Recommended)' : model === 'linear' ? 'Linear Allocation' : 'Last Click Session'}</span>
                    <BarChart2 className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right side live interactive display card */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1]/60 dark:border-[#3C3C3A]/60 rounded-sm p-8 shadow-premium relative">
              <div className="absolute top-4 right-4 flex items-center gap-1.5 font-mono text-[9px] text-[#A8A6A1] uppercase bg-[#FAF9F6] dark:bg-[#121212] px-2 py-1 border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs">
                <RefreshCw className="w-3 h-3 animate-spin text-[#C5A880]" />
                Live Handshake Sync
              </div>

              <div className="flex items-center gap-4 border-b border-[#FAF9F6] dark:border-[#2A2A29] pb-6 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#C5A880]/10 flex items-center justify-center text-[#C5A880]">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-sm">Blended Attribution Matrix</h4>
                  <p className="font-mono text-[10px] text-[#A8A6A1] uppercase">WEIGHT ENGINE: ACTIVE</p>
                </div>
              </div>

              {/* Data metrics breakdown */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="border-r border-[#FAF9F6] dark:border-[#2A2A29] pr-4">
                  <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider">Meta Ads credit</span>
                  <div className="font-display text-xl font-light mt-1 text-[#2A2A28] dark:text-[#ECEAE6]">{currentAttr.meta}</div>
                </div>
                <div className="border-r border-[#FAF9F6] dark:border-[#2A2A29] pr-4">
                  <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider">Google Ads credit</span>
                  <div className="font-display text-xl font-light mt-1 text-[#2A2A28] dark:text-[#ECEAE6]">{currentAttr.google}</div>
                </div>
                <div className="border-r border-[#FAF9F6] dark:border-[#2A2A29] pr-4">
                  <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider">Shopify Verified</span>
                  <div className="font-display text-xl font-light mt-1 text-[#C5A880]">{currentAttr.shopify}</div>
                </div>
                <div>
                  <span className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider">Telemetry Trust</span>
                  <div className={`font-mono text-xs font-semibold mt-1.5 uppercase ${
                    currentAttr.trust.includes('High') ? 'text-emerald-500' : currentAttr.trust.includes('Medium') ? 'text-amber-500' : 'text-rose-500'
                  }`}>{currentAttr.trust}</div>
                </div>
              </div>

              {/* Graphic Flow Simulation */}
              <div className="h-[120px] bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs flex flex-col justify-center px-6 relative overflow-hidden">
                <div className="flex justify-between items-center mb-2 z-10">
                  <span className="font-mono text-[9px] text-[#5C5A56] dark:text-[#A8A6A1] uppercase">Aggregated Telemetry (Meta/Google Click Node)</span>
                  <span className="font-mono text-[9px] text-[#C5A880]">Blended Attribution Logic</span>
                </div>
                <div className="w-full bg-[#E7E5E1] dark:bg-[#3C3C3A] h-[3px] rounded-full overflow-hidden relative z-10">
                  <motion.div 
                    animate={{ width: activeModel === 'decay' ? '82%' : activeModel === 'linear' ? '65%' : '40%' }}
                    transition={{ duration: 0.6 }}
                    className="h-full bg-[#C5A880]"
                  />
                </div>
                <div className="flex justify-between font-mono text-[8px] text-[#A8A6A1] uppercase mt-2 z-10">
                  <span>Customer Click Path</span>
                  <span>Conversion Ledger Verified</span>
                </div>

                {/* Animated Particle background flow */}
                <div className="absolute inset-0 flex items-center justify-between px-10 pointer-events-none opacity-20">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ x: [0, 400], opacity: [0, 1, 0] }}
                      transition={{ duration: 2 + i * 0.4, repeat: Infinity, ease: 'linear' }}
                      className="w-1 h-1 bg-[#C5A880] rounded-full"
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Spend Forecasting & Slider Section */}
      <section id="forecast" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Slider Side Panel */}
          <div className="lg:col-span-6 bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1]/60 dark:border-[#3C3C3A]/60 rounded-sm p-8 shadow-premium">
            <div className="px-3 py-1 border border-[#C5A880]/30 rounded-xs bg-[#C5A880]/5 text-[#C5A880] text-[9px] font-mono tracking-widest uppercase mb-4 inline-block">
              AI FORWARD FORECAST
            </div>
            <h4 className="font-display font-light text-2xl mb-4">Ad Spend Scaling Simulator</h4>
            <p className="font-sans text-[#5C5A56] dark:text-[#A8A6A1] text-xs leading-relaxed mb-8">
              Adjust the daily blended ad spend slider below. The machine learning model forecasts incremental Revenue based on historical cohort conversion decays.
            </p>

            {/* Slider Widget */}
            <div className="mb-8">
              <div className="flex justify-between font-mono text-[10px] uppercase text-[#A8A6A1] mb-2">
                <span>Simulated Daily Spend</span>
                <span className="text-[#C5A880] font-bold font-mono">${forecastSpend.toLocaleString()}/day</span>
              </div>
              <input 
                type="range" 
                min={20000} 
                max={250000} 
                step={5000} 
                value={forecastSpend} 
                onChange={(e) => setForecastSpend(Number(e.target.value))}
                className="w-full accent-[#C5A880] h-1.5 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[9px] text-[#A8A6A1] mt-2">
                <span>$20,000 (Conservative)</span>
                <span>$250,000 (Aggressive Scale)</span>
              </div>
            </div>

            {/* Calculated Results */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FAF9F6] dark:bg-[#121212] p-4 border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                <span className="font-mono text-[9px] text-[#A8A6A1] uppercase block">Expected Weekly Revenue</span>
                <div className="font-display text-lg font-light mt-1 text-[#2A2A28] dark:text-[#ECEAE6]">
                  ${Math.round(forecastSpend * 7 * (3.4 - (forecastSpend / 500000))).toLocaleString()}
                </div>
              </div>
              <div className="bg-[#FAF9F6] dark:bg-[#121212] p-4 border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs">
                <span className="font-mono text-[9px] text-[#A8A6A1] uppercase block">Expected Blended ROAS</span>
                <div className="font-display text-lg font-light mt-1 text-[#C5A880]">
                  {(3.4 - (forecastSpend / 500000)).toFixed(2)}x
                </div>
              </div>
            </div>
          </div>

          {/* Forecasting Text Details */}
          <div className="lg:col-span-6 flex flex-col items-start justify-center">
            <h3 className="font-display font-light text-3xl md:text-4xl tracking-tight leading-tight mb-6">
              Spend Velocity & Predictive ROI
            </h3>
            <p className="font-sans text-[#5C5A56] dark:text-[#A8A6A1] text-sm leading-relaxed mb-6">
              When scaling budgets, ad accounts experience CTR decays and CPA inflation. Our platform constructs predictive graphs mapping the threshold where ad spend hits diminishing returns.
            </p>

            <ul className="flex flex-col gap-4 text-xs font-sans text-[#5C5A56] dark:text-[#A8A6A1]">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#C5A880]/10 rounded-full flex items-center justify-center text-[#C5A880] shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Predicts creative fatigue 14 days before performance declines.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#C5A880]/10 rounded-full flex items-center justify-center text-[#C5A880] shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Automatically scales budget to maximum ROI channels.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#C5A880]/10 rounded-full flex items-center justify-center text-[#C5A880] shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Minimizes wasted spend in over-saturated advertising cohorts.</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Ecosystem Logos Grid */}
      <section className="py-20 border-y border-[#E7E5E1]/50 dark:border-[#3C3C3A]/30 bg-[#FAF8F4]/40 dark:bg-[#171716]/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#A8A6A1] mb-12">
            INTEGRATED API ECOSYSTEM
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {platforms.map((plat) => (
              <div 
                key={plat.name}
                className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 rounded-xs p-6 flex flex-col items-center justify-center transition-all hover:scale-[1.02] shadow-premium"
              >
                <div className={`px-2.5 py-1 rounded-xs font-mono text-[9px] font-semibold uppercase mb-2 ${plat.color}`}>
                  {plat.name.split(' ')[0]}
                </div>
                <div className="font-display font-medium text-xs text-center">{plat.name}</div>
                <div className="font-mono text-[8px] text-[#A8A6A1] text-center mt-1 uppercase">{plat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="px-3 py-1 border border-[#C5A880]/30 rounded-xs bg-[#C5A880]/5 text-[#C5A880] text-[9px] font-mono tracking-widest uppercase mb-4 inline-block">
            ACQUISITION PLAN
          </div>
          <h3 className="font-display font-light text-3xl md:text-4xl tracking-tight">Quiet Luxury Tiering</h3>
          <p className="font-sans text-[#5C5A56] dark:text-[#A8A6A1] text-sm mt-3">
            Elite tooling designed for scale-focused growth agencies and direct-to-consumer e-commerce enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1]/50 dark:border-[#3C3C3A]/50 rounded-xs p-8 flex flex-col justify-between shadow-premium">
            <div>
              <div className="font-mono text-[10px] text-[#A8A6A1] tracking-widest uppercase mb-4">EXECUTIVE</div>
              <div className="font-display text-3xl font-light mb-6">$1,200 <span className="text-xs text-[#A8A6A1]">/ mo</span></div>
              <ul className="flex flex-col gap-4 text-xs font-sans text-[#5C5A56] dark:text-[#A8A6A1] border-t border-[#FAF9F6] dark:border-[#2A2A29] pt-6">
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Up to $100K Monthly Ad Spend</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Meta, Google, Shopify Integrations</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Time Decay Attribution Logic</span>
                </li>
              </ul>
            </div>
            <button 
              onClick={onEnterApp}
              className="w-full mt-8 py-3 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-[#FAF9F6] dark:hover:bg-[#121212] text-[11px] font-mono tracking-widest uppercase transition-all rounded-xs"
            >
              LAUNCH TRIAL DEMO
            </button>
          </div>

          {/* Card 2 - Premium/Elite */}
          <div className="bg-[#FAF8F4] dark:bg-[#171716] border-2 border-[#C5A880] rounded-xs p-8 flex flex-col justify-between shadow-premium relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#C5A880] text-[#121212] font-mono text-[8px] tracking-widest uppercase rounded-xs font-semibold">
              MOST RECOMMENDED
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#C5A880] tracking-widest uppercase mb-4 font-semibold">AGENCY ENTERPRISE</div>
              <div className="font-display text-3xl font-light mb-6">$3,500 <span className="text-xs text-[#A8A6A1]">/ mo</span></div>
              <ul className="flex flex-col gap-4 text-xs font-sans text-[#5C5A56] dark:text-[#A8A6A1] border-t border-[#E7E5E1]/60 dark:border-[#3C3C3A]/60 pt-6">
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Unlimited Monthly Ad Spend</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>All 9 Custom Platform Connectors</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>AI Spend Forecasting Strategy</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Complete White Label Branding Suite</span>
                </li>
              </ul>
            </div>
            <button 
              onClick={onEnterApp}
              className="w-full mt-8 py-3 bg-[#2A2A28] text-[#FAF9F6] dark:bg-[#ECEAE6] dark:text-[#121212] text-[11px] font-mono tracking-widest uppercase transition-all rounded-xs hover:opacity-90 shadow-premium"
            >
              RUN SIMULATION
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1]/50 dark:border-[#3C3C3A]/50 rounded-xs p-8 flex flex-col justify-between shadow-premium">
            <div>
              <div className="font-mono text-[10px] text-[#A8A6A1] tracking-widest uppercase mb-4">CUSTOM BESPOKE</div>
              <div className="font-display text-3xl font-light mb-6">CUSTOM ADVISORY</div>
              <ul className="flex flex-col gap-4 text-xs font-sans text-[#5C5A56] dark:text-[#A8A6A1] border-t border-[#FAF9F6] dark:border-[#2A2A29] pt-6">
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Dedicated Data Scientist Liaison</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Custom Local Hosting Node deployment</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>SLA API Handshake Agreements</span>
                </li>
              </ul>
            </div>
            <button 
              onClick={onEnterApp}
              className="w-full mt-8 py-3 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-[#FAF9F6] dark:hover:bg-[#121212] text-[11px] font-mono tracking-widest uppercase transition-all rounded-xs"
            >
              LAUNCH ADVISORY DEMO
            </button>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-[#2A2A28] text-[#ECEAE6] py-24 text-center select-none relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,#ffffff_1px,transparent_0)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-xl mx-auto px-6 relative z-10">
          <h2 className="font-display font-light text-4xl mb-6 tracking-tight">Experience Elite SaaS Craft</h2>
          <p className="font-sans text-[#A8A6A1] text-sm mb-10 leading-relaxed">
            Don't build generic analytics dashboards. Empower your scaling media operations with Apple-level design telemetry.
          </p>
          <button 
            onClick={onEnterApp}
            className="px-8 py-4 bg-[#C5A880] text-[#121212] text-[11px] font-mono tracking-widest uppercase font-medium hover:opacity-90 transition-all rounded-xs shadow-premium flex items-center gap-2 mx-auto"
          >
            ENTER EXECUTIVE SYSTEM NOW
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Bottom Footer links */}
      <footer className="bg-[#FAF9F6] dark:bg-[#121212] py-8 border-t border-[#E7E5E1]/40 dark:border-[#3C3C3A]/40 text-center font-mono text-[9px] text-[#A8A6A1] tracking-wider">
        <div>© 2026 AETHER LABS INC. ALL RIGHTS RESERVED. SWISS INDUSTRIAL DESIGN CONSTRAINTS COMPLIED WITH.</div>
      </footer>
    </div>
  );
};
