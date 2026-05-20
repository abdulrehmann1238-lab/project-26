import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicLoaderProps {
  onComplete: () => void;
}

export const CinematicLoader: React.FC<CinematicLoaderProps> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [dataStream, setDataStream] = useState<string[]>([]);

  const steps = [
    'INITIALIZING SYSTEM KERNEL',
    'ESTABLISHING SECURE OAUTH HANDSHAKES',
    'STREAMING AD telemetry MATRIX',
    'COMPUTING ATTRIBUTION GRAPH WEIGHTS',
    'COMPILING PREDICTIVE AI FORECASTS',
    'INTEGRATING SHOPIFY COMMERCE STREAM',
    'ASSEMBLING BLENDED ROAS DASHBOARD'
  ];

  // Particle Streams Generator
  useEffect(() => {
    const streams = [
      'GET /api/v3/meta-ads/campaigns HTTP/1.1 -> 200 OK (142ms)',
      'POST /oauth/token/google-ads -> Handshake Established',
      'GET /api/v1/shopify/orders?limit=100 -> Sync Completed',
      'GET /v2/pinterest/telemetry -> Weighted Graph Rebuilt',
      'GET /attribution/models/decay -> Coefficient: 0.8421',
      'GET /v1/stripe/invoices?status=paid -> Blended MRR Updated',
      'POST /forecasting/predictive/roi -> Standard Error: <0.018',
      'GET /api/tiktok/creatives/ctr -> Target CTR > 3.25%',
      'SYSTEM CORE -> GPU Acceleration Engaged (120 FPS)'
    ];

    const interval = setInterval(() => {
      setDataStream(prev => [streams[Math.floor(Math.random() * streams.length)], ...prev.slice(0, 10)]);
    }, 280);

    return () => clearInterval(interval);
  }, []);

  // Loading Progression
  useEffect(() => {
    const totalDuration = 4800; // 4.8 seconds of cinematic loading
    const intervalTime = 40;
    const stepsCount = totalDuration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentPercent = Math.min(100, Math.floor((currentStep / stepsCount) * 100));
      setPercent(currentPercent);

      // Determine active status step
      const stepIdx = Math.min(
        steps.length - 1,
        Math.floor((currentPercent / 100) * steps.length)
      );
      setActiveStep(stepIdx);

      if (currentStep >= stepsCount) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#121212] flex flex-col justify-between p-12 overflow-hidden select-none">
      {/* Background Micro Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,#ffffff_1px,transparent_0)] bg-[size:16px_16px] pointer-events-none" />

      {/* Top Telemetry Header */}
      <div className="flex justify-between items-start font-mono text-[9px] text-[#A8A6A1] tracking-wider uppercase">
        <div className="flex gap-8">
          <div>SYSTEM: AETHER CORE V5.82</div>
          <div>LOC: CH-ZH // DE-MUC</div>
          <div>PING: 14ms (blended)</div>
        </div>
        <div className="text-right">
          <div>NODE ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
          <div>ACCEL: METAL/WEBGPU ACTIVE</div>
        </div>
      </div>

      {/* Center Cinematic Logo & Assembling Metrics */}
      <div className="max-w-xl mx-auto w-full flex flex-col items-center justify-center py-20 z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          {/* Custom Elegant Swiss-Style Logo */}
          <div className="relative w-16 h-16 mb-8 flex items-center justify-center">
            {/* Outer Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border border-dashed border-[#C5A880]/30 rounded-full"
            />
            {/* Inner Core */}
            <div className="w-10 h-10 border-2 border-[#ECEAE6]/80 rounded-sm flex items-center justify-center transform rotate-45">
              <div className="w-4 h-4 bg-[#C5A880] rounded-xs" />
            </div>
          </div>

          <h1 className="font-display text-3xl font-light text-[#ECEAE6] tracking-[0.3em] uppercase mb-1">
            A E T H E R
          </h1>
          <p className="font-sans text-[10px] text-[#A8A6A1] tracking-[0.5em] uppercase mb-16">
            ADVERTISING INTELLIGENCE
          </p>
        </motion.div>

        {/* Dynamic Telemetry Lines */}
        <div className="w-full h-[180px] font-mono text-[10px] text-[#A8A6A1]/40 overflow-hidden mb-12 flex flex-col gap-1 border-y border-[#3C3C3A]/20 py-4 select-none pointer-events-none">
          <AnimatePresence>
            {dataStream.map((stream, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.7 - idx * 0.08, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-4 text-[#C5A880]/60"
              >
                <span className="text-[#A8A6A1]/30">[{(idx + 1).toString().padStart(2, '0')}]</span>
                <span className="truncate">{stream}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Loading Progress Slider */}
        <div className="w-full flex flex-col gap-3">
          <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-[#ECEAE6]">
            <span className="text-[#C5A880] font-medium transition-all duration-300">
              {steps[activeStep]}
            </span>
            <span className="text-[#ECEAE6]/80">{percent}%</span>
          </div>

          {/* Bar wrapper */}
          <div className="w-full h-[2px] bg-[#3C3C3A] rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#ECEAE6] via-[#C5A880] to-[#ECEAE6]"
              style={{ width: `${percent}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Legal / Version Info */}
      <div className="flex justify-between items-end font-mono text-[9px] text-[#A8A6A1]/50 tracking-wider">
        <div>© 2026 AETHER LABS INC. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-6">
          <div>SECURE ATTRIBUTION PROTOCOL v4.1</div>
          <div>ENCRYPTED LINK ACTIVE</div>
        </div>
      </div>
    </div>
  );
};
