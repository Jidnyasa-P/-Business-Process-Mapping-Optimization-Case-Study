import React, { useState } from 'react';
import { 
  BarChart4, GitPullRequest, Info
} from 'lucide-react';

// Import our custom operational tabs
import DashboardTab from './components/DashboardTab';
import MethodologyTab from './components/MethodologyTab';

type TabType = 'dashboard' | 'methodology';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans text-zinc-200 antialiased flex flex-col">
      
      {/* 1. Global Consulting Header */}
      <header className="sticky top-0 z-50 bg-[#0F0F0F] text-white brutalist-border border-t-s border-x-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand Sector */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 neon-bg flex items-center justify-center font-bold text-xs italic tracking-tighter">
              APX
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xs font-bold tracking-[0.2em] uppercase text-white font-sans">
                  Apex Operations Consulting Group
                </h1>
                <span className="bg-[#D1FF00]/10 text-[#D1FF00] text-[9px] font-bold px-1.5 py-0.5 border border-[#D1FF00]/30 uppercase tracking-widest">
                  Live Portfolio
                </span>
              </div>
              <p className="text-[9px] text-zinc-500 font-mono mt-0.5 uppercase tracking-wider">
                BPM-02 / Process Mapping & Optimization Suite
              </p>
            </div>
          </div>

          {/* Core Navigation menu */}
          <nav className="flex bg-[#0A0A0A] p-1 brutalist-border overflow-x-auto max-w-full">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-3.5 py-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'dashboard' 
                  ? 'neon-bg font-bold shadow-none' 
                  : 'text-zinc-400 hover:text-[#D1FF00] hover:bg-[#1A1A1A]'
              }`}
              id="nav_btn_dashboard"
            >
              <BarChart4 className="w-3.5 h-3.5" />
              Executive Dashboard
            </button>

            <button 
              onClick={() => setActiveTab('methodology')}
              className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-3.5 py-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'methodology' 
                  ? 'neon-bg font-bold shadow-none' 
                  : 'text-zinc-400 hover:text-[#D1FF00] hover:bg-[#1A1A1A]'
              }`}
              id="nav_btn_methodology"
            >
              <GitPullRequest className="w-3.5 h-3.5" />
              BA Methodology
            </button>
          </nav>

        </div>
      </header>

      {/* 2. Primary Layout Canvas */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 w-full">
        
        {/* Intro Alert: Explaining the project vibe */}
        <div className="bg-[#0E0E0E] brutalist-border p-4 text-zinc-300 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-zinc-900 border border-zinc-800 text-[#D1FF00] shrink-0">
              <Info className="w-4 h-4 neon-pulse" />
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#D1FF00]">
                Business Process Mapping &amp; Optimization Blueprint
              </h2>
              <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed font-mono">
                Step into a professional operational diagnostic simulation. Analyze operational workflows, isolate delays, and configure re-engineering sliders to calculate optimized ROIs!
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="bg-[#0A0A0A] text-[#D1FF00] text-[10px] font-mono px-2.5 py-1 brutalist-border whitespace-nowrap inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D1FF00] inline-block animate-ping"></span> Dataset: 100 Logs
            </span>
          </div>
        </div>

        {/* Tab Router Switch */}
        <div className="animate-fade-in">
          {activeTab === 'dashboard' && <DashboardTab />}
          {activeTab === 'methodology' && <MethodologyTab />}
        </div>

      </main>

      {/* 3. Humble Footer */}
      <footer className="bg-[#0F0F0F] brutalist-border border-b-0 border-x-0 text-zinc-500 py-6 mt-12 text-center text-[10px] tracking-wider uppercase font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Apex Operations Consulting. Designed for Business Analysts &amp; Process Engineers.</span>
          <span className="text-zinc-600">Six Sigma Green/Black Belt Methodology Standards</span>
        </div>
      </footer>

    </div>
  );
}
