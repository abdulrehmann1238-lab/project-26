import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, LayoutGrid, ArrowRight, RefreshCw, KeyRound, Server } from 'lucide-react';
import { useMockData } from '../hooks/useMockData';

interface AuthScreenProps {
  onAuthSuccess: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthSuccess }) => {
  const { workspace, setWorkspace } = useMockData();
  const [authStep, setAuthStep] = useState<'login' | 'authenticating' | 'workspace'>('login');
  const [ssoProvider, setSsoProvider] = useState<string>('');
  const [customWorkspace, setCustomWorkspace] = useState('');

  const workspaces = [
    { name: 'Aether Growth Agency', desc: 'Bespoke multi-client workspace. Margin markups active.', id: 'agency', color: 'border-l-4 border-l-[#C5A880]' },
    { name: 'Nike Enterprise', desc: 'Global athletic performance tracking. 14 ad accounts mapped.', id: 'nike', color: 'border-l-4 border-l-slate-700' },
    { name: 'LVMH Luxe Campaign', desc: 'Ultra-high CPM demographic targeting. Blended metrics verified.', id: 'lvmh', color: 'border-l-4 border-l-stone-400' }
  ];

  const handleSsoClick = (provider: string) => {
    setSsoProvider(provider);
    setAuthStep('authenticating');
    
    // Simulate SSO OAuth Handshake progress
    setTimeout(() => {
      setAuthStep('workspace');
    }, 2200);
  };

  const handleWorkspaceSelect = (wsName: string) => {
    setWorkspace(wsName);
    setAuthStep('authenticating');
    
    // Finalizing connection
    setTimeout(() => {
      onAuthSuccess();
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2A2A28] dark:bg-[#121212] dark:text-[#ECEAE6] flex items-center justify-center p-6 font-sans telemetry-grid">
      <div className="max-w-md w-full bg-white dark:bg-[#1E1E1D] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-sm p-8 shadow-premium relative overflow-hidden">
        {/* Top telemetry visual accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#ECEAE6] via-[#C5A880] to-[#ECEAE6]" />

        <AnimatePresence mode="wait">
          {/* STEP 1: Main Login Screen */}
          {authStep === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col"
            >
              {/* Logo Frame */}
              <div className="flex items-center gap-3 mb-8 self-center">
                <div className="w-6 h-6 border border-[#2A2A28] dark:border-[#ECEAE6] rounded-xs flex items-center justify-center transform rotate-45 bg-[#2A2A28] dark:bg-[#ECEAE6]">
                  <div className="w-2 h-2 bg-[#C5A880] rounded-xs" />
                </div>
                <span className="font-display font-light text-lg tracking-[0.2em] uppercase">AETHER CORE</span>
              </div>

              <div className="text-center mb-8">
                <h2 className="font-display font-light text-xl">Sign in to Enterprise Intelligence</h2>
                <p className="font-sans text-xs text-[#A8A6A1] mt-2">SECURE SINGLE SIGN-ON CREDENTIAL CHECK</p>
              </div>

              {/* SSO Selection Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => handleSsoClick('Google Workspace')}
                  className="w-full py-3.5 px-4 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-[#FAF9F6] dark:hover:bg-[#121212] rounded-xs text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-3 active:scale-98"
                >
                  <KeyRound className="w-4 h-4 text-[#C5A880]" />
                  <span>Google SSO Handshake</span>
                </button>
                
                <button
                  onClick={() => handleSsoClick('Microsoft Azure')}
                  className="w-full py-3.5 px-4 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-[#FAF9F6] dark:hover:bg-[#121212] rounded-xs text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-3 active:scale-98"
                >
                  <Server className="w-4 h-4 text-[#C5A880]" />
                  <span>Azure AD Directory SSO</span>
                </button>

                <button
                  onClick={() => handleSsoClick('Okta Gateway')}
                  className="w-full py-3.5 px-4 border border-[#E7E5E1] dark:border-[#3C3C3A] hover:bg-[#FAF9F6] dark:hover:bg-[#121212] rounded-xs text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-3 active:scale-98"
                >
                  <Shield className="w-4 h-4 text-[#C5A880]" />
                  <span>Enterprise Okta Portal</span>
                </button>
              </div>

              {/* Security Badge */}
              <div className="mt-8 border-t border-[#FAF9F6] dark:border-[#2A2A29] pt-6 flex items-center justify-center gap-2 text-[10px] font-mono text-[#A8A6A1] uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5 text-emerald-500" />
                <span>AES-256 Bit Decryption active</span>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Authenticating Progress State */}
          {authStep === 'authenticating' && (
            <motion.div
              key="authenticating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center py-12"
            >
              <RefreshCw className="w-8 h-8 animate-spin text-[#C5A880] mb-6" />
              <h3 className="font-mono text-xs tracking-widest uppercase mb-2">
                {ssoProvider ? 'AUTHENTICATING SSO CREDENTIALS' : 'BUILDING BLENDED METRICS TELEMETRY'}
              </h3>
              <p className="font-mono text-[9px] text-[#A8A6A1] uppercase tracking-wider text-center max-w-[280px]">
                {ssoProvider 
                  ? `Establishing encrypted tokens exchange with ${ssoProvider}...`
                  : 'Mapping Meta click nodes, loading cohort indices, and building Swiss layout system...'}
              </p>
            </motion.div>
          )}

          {/* STEP 3: Workspace Selection Onboarding */}
          {authStep === 'workspace' && (
            <motion.div
              key="workspace"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col"
            >
              <div className="text-center mb-8">
                <LayoutGrid className="w-6 h-6 text-[#C5A880] mx-auto mb-4" />
                <h2 className="font-display font-light text-xl">Select Target Workspace</h2>
                <p className="font-sans text-xs text-[#A8A6A1] mt-2">DETERMINES TELEMETRY CONFIGURATION AND MOCK DATA SCALE</p>
              </div>

              <div className="flex flex-col gap-4">
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => handleWorkspaceSelect(ws.name)}
                    className={`w-full text-left p-4 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs transition-all hover:scale-[1.01] hover:border-[#C5A880] flex justify-between items-center group ${ws.color}`}
                  >
                    <div>
                      <h4 className="font-display font-medium text-xs text-[#2A2A28] dark:text-[#ECEAE6] group-hover:text-[#C5A880] transition-colors">{ws.name}</h4>
                      <p className="font-sans text-[10px] text-[#A8A6A1] mt-1 pr-6 leading-relaxed">{ws.desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#A8A6A1] group-hover:translate-x-1 transition-transform shrink-0" />
                  </button>
                ))}

                {/* Custom workspace builder */}
                <div className="border-t border-[#FAF9F6] dark:border-[#2A2A29] pt-4 mt-2">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Bespoke Workspace Name..."
                      value={customWorkspace}
                      onChange={(e) => setCustomWorkspace(e.target.value)}
                      className="flex-1 px-3 py-2 bg-[#FAF9F6] dark:bg-[#121212] border border-[#E7E5E1] dark:border-[#3C3C3A] rounded-xs text-xs font-mono placeholder-[#A8A6A1] focus:outline-none focus:border-[#C5A880]"
                    />
                    <button
                      onClick={() => customWorkspace.trim() && handleWorkspaceSelect(customWorkspace.trim())}
                      className="px-4 bg-[#2A2A28] text-white dark:bg-[#ECEAE6] dark:text-black hover:opacity-90 rounded-xs text-[10px] font-mono tracking-widest uppercase transition-all"
                    >
                      CREATE
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
