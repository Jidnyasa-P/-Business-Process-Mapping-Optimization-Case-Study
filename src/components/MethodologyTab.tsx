import React, { useState } from 'react';
import { 
  GitPullRequest, Users, Eye, Database, Map, FileSpreadsheet, AlertOctagon, 
  HelpCircle, Shrink, Shuffle, RefreshCw, Layers, AreaChart, Lightbulb, CheckSquare
} from 'lucide-react';

const EXECUTIVE_STEPS = [
  {
    step: 1,
    title: "Business Problem Definition",
    desc: "Define the strategic friction hurting the business. Pinpoint cycle variances, SLA penalties, and customer churn drivers.",
    tip: "E.g. Background verification cycles take 130+ hours, causing 18% of pre-onboard candidate drop-offs."
  },
  {
    step: 2,
    title: "Stakeholder Identification",
    desc: "Map downstream & upstream actors using RACI grids (Responsible, Accountable, Consulted, Informed) to secure corporate buy-in.",
    tip: "Process Owners (HR Directors), Actors (IT Admins), Customers (Hiring Managers)."
  },
  {
    step: 3,
    title: "Current Process Understanding",
    desc: "Conduct structured stakeholder interview cycles and shadow working resources to record actual operational sequences.",
    tip: "Observe real actions instead of relying solely on biased, written employee SOP manuals."
  },
  {
    step: 4,
    title: "Data Collection & Logs",
    desc: "Collect high-fidelity transactional records: timestamps, active labor durations, queue logs, and error rework counters.",
    tip: "A standard benchmark dataset requires at least 100 process records for statistical reliability."
  },
  {
    step: 5,
    title: "Process Mapping (As-Is)",
    desc: "Create logical visual sequences of standard paths. Highlight the physical movement of data/materials across actors.",
    tip: "Use swimlanes to segregate tasks belonging to distinct organizational silos."
  },
  {
    step: 6,
    title: "As-Is Process Documentation",
    desc: "Lock in base documentation outlining cycle baselines, SLA achievements, and cost per transaction.",
    tip: "This acts as the mathematical baseline for all future improvement ROI metrics."
  },
  {
    step: 7,
    title: "Bottleneck Analysis",
    desc: "Isolate activities where task backlogs build up. Identify stages where wait times vastly exceed active work time.",
    tip: "Calculate the Process Efficiency Ratio. Anything under 15% indicates severe queueing bottlenecks."
  },
  {
    step: 8,
    title: "Root Cause Analysis (RCA)",
    desc: "Investigate structural reasons behind bottlenecks. Drill below surface symptoms using the 5-Whys method and Fishbone diagrams.",
    tip: "Failing to execute RCA leads to over-automating broken workflows instead of re-engineering them."
  },
  {
    step: 9,
    title: "Gap Analysis",
    desc: "Compare current metrics against optimal industry standards to identify design discrepancies.",
    tip: "E.g. Invoicing matching errors average 18% compared to the top-quartile industry benchmark of 2%."
  },
  {
    step: 10,
    title: "Process Optimization Design",
    desc: "Formulate streamlining ideas using Lean wastes elimination guidelines (Muda, Mura, Muri) and automation workflows.",
    tip: "Focus first on low-hanging fruits like approval escalation buffers and form digitizations."
  },
  {
    step: 11,
    title: "To-Be Process Design",
    desc: "Draft the optimized future work-path, embedding RPA bots, automated API linkages, and direct digital sign-offs.",
    tip: "Ensure all manual verification tasks are designed out through database-level credit matrices."
  },
  {
    step: 12,
    title: "Impact & Financial Analysis",
    desc: "Measure the projected ROI, capacity increases, cycle time compressions, and monthly cost-benefit margins.",
    tip: "Present financial savings as direct operational leverage to secure VP and CFO approval."
  },
  {
    step: 13,
    title: "Recommendation Development",
    desc: "Compile recommendations into a concise executive proposal alongside project timelines and resource plans.",
    tip: "Drafting bulletproof suggestions with realistic milestones builds massive consulting credibility."
  },
  {
    step: 14,
    title: "Dashboard & Metric Creation",
    desc: "Configure interactive operational reporting dashboards to track live cycle metrics and hold SLAs.",
    tip: "KPI placement matters: keep high-level outcomes on top, and detailed tables below."
  },
  {
    step: 15,
    title: "Final Presentation Preparation",
    desc: "Format clear slides highlighting the financial as-is baseline vs the re-engineered future results.",
    tip: "Structure slides with a punchy executive summary on slide 1 followed by verified data charts."
  }
];

const METHODOLOGY_METRICS = [
  { name: "Process Cycle Time", formula: "Active Work Duration + Waiting Time + Approval Time", desc: "The total elapsed duration of an activity from first trigger to final handoff." },
  { name: "Waiting Time", formula: "Timestamp Action B - Timestamp Action A Completion", desc: "Idle duration spent sitting in queues, email boxes, or system handoffs." },
  { name: "Approval Time", formula: "Manager Sign-off Timestamp - Request Initial Submission", desc: "Hold delays specifically attributed to senior executive authorizations." },
  { name: "Process Cost (Direct)", formula: "Activity Work hours × Resource Billing Rate Constant", desc: "The direct labor and system cost of executing that explicit operation." },
  { name: "SLA Achievement Rate %", formula: "(On-Time completions ÷ Total Transactions) × 100", desc: "Percentage of runs that met or surpassed established Service Level Agreements." },
  { name: "Cost Per Transaction", formula: "Total Operating Cost ÷ Successfully Processed Volume", desc: "Financial efficiency of the pipeline. Slashes dramatically through RPA integration." },
  { name: "Error Rate %", formula: "(Transactions containing errors ÷ Total Volume) × 100", desc: "Percentage of processing records needing correction or secondary review." },
  { name: "Rework Rate %", formula: "(Re-processed transactions due to error ÷ Total Volume) × 100", desc: "Portion of errors requiring complete repetitions of preceding tasks." },
  { name: "Productivity %", formula: "(Completed Transactions without Errors ÷ Scheduled Volume) × 100", desc: "Yield metric validating workforce throughput and quality standards." }
];

export default function MethodologyTab() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [activeFiveWhy, setActiveFiveWhy] = useState<string>('hire');
  
  // Custom calculator state
  const [calcActive, setCalcActive] = useState<number>(4);
  const [calcWait, setCalcWait] = useState<number>(12);
  const [calcApprove, setCalcApprove] = useState<number>(3);

  // Custom SIPOC builder state
  const [sipocIndex, setSipocIndex] = useState<number>(0);
  const sipocTemplates = [
    {
      title: "Order-to-Cash (O2C)",
      suppliers: ["B2C Customer", "Sales Team", "Warehouse System"],
      inputs: ["Online Order Form", "Credit Rating Profile", "Inventory Stock Status"],
      process: ["Receive Order Entry", "Check Customer Credit Match", "Allocate Warehouse Items", "Pack & Label Courier Box", "Payment Reconciliation"],
      outputs: ["Packed Cartons", "Dispatched Invoice", "Shipped Notification"],
      customers: ["End Purchase Customer", "Internal Finance Ledger"]
    },
    {
      title: "Hire-to-Onboard (H2R)",
      suppliers: ["Candidates", "Hiring Managers", "Background Agency"],
      inputs: ["Signed Offer Letter", "I-9 Verification Form", "Hardware IT Request"],
      process: ["Initiate Vetting Portal", "Verify Criminal & Academic Logs", "Configure Laptop Hardware", "Provision Azure System Credentials", "HR Induction Program"],
      outputs: ["Active Workday Profile", "Shipped IT Assets", "Signed Employment Agreement"],
      customers: ["Hired Employee", "Hiring Department Head"]
    }
  ];

  const currentSipoc = sipocTemplates[sipocIndex];

  // Process Efficiency Ratio calculation
  const calculatedPer = ((calcActive / (calcActive + calcWait + calcApprove)) * 100).toFixed(1);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Introduction banner */}
      <div className="bg-[#0F0F0F] brutalist-border p-6 text-white text-left">
        <h2 className="text-lg font-bold uppercase tracking-widest text-[#D1FF00] flex items-center gap-2">
          <GitPullRequest className="w-5 h-5 text-[#D1FF00]" />
          Structured Business Analysis Methodology
        </h2>
        <p className="text-xs text-zinc-400 mt-1 max-w-3xl font-mono">
          A step-by-step roadmap designed around Six Sigma DMAIC principles. Use these templates, calculators, and guidelines to master operational diagnostics.
        </p>
      </div>

      {/* 2 column grid: 15-Steps Accordion list + Interactive Toolkit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: 15-Steps Roadmap (7 Columns wrapper) */}
        <div className="lg:col-span-7 bg-[#0E0E0E] brutalist-border p-5 text-zinc-200">
          <div className="pb-3 border-b border-[#222222] flex items-center justify-between font-mono">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white">The 15-Step Optimization Lifecycle</h3>
              <p className="text-[10px] text-zinc-500 mt-0.5">Click any stage to view process constraints and analyst actions.</p>
            </div>
            <span className="bg-[#D1FF00]/10 text-[#D1FF00] text-[9px] uppercase font-bold px-2 py-0.5 border border-[#D1FF00]/20">DMAIC Aligned</span>
          </div>

          <div className="space-y-2 mt-4 max-h-[580px] overflow-y-auto pr-2 scrollbar-brutalist">
            {EXECUTIVE_STEPS.map((s) => {
              const isSelected = activeStep === s.step;
              return (
                <div 
                  key={s.step} 
                  onClick={() => setActiveStep(s.step)}
                  className={`p-3 transition-all cursor-pointer border ${
                    isSelected 
                      ? 'bg-zinc-900 border-[#D1FF00] text-white' 
                      : 'bg-[#0A0A0A] border-[#222222] text-zinc-400 hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold font-mono border ${
                      isSelected ? 'bg-[#D1FF00] border-transparent text-black' : 'bg-[#0F0F0F] border-[#333333] text-zinc-400'
                    }`}>
                      {s.step}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider font-mono">{s.title}</span>
                  </div>
                  
                  {isSelected && (
                    <div className="mt-2.5 pt-2.5 border-t border-[#333333] text-[11px] leading-relaxed text-zinc-300 font-mono">
                      <p>{s.desc}</p>
                      <div className="bg-[#0A0A0A] p-2 border border-[#333333] mt-2 text-[10px] text-[#D1FF00]">
                        <strong className="text-zinc-300">Analyst Tip:</strong> {s.tip}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Interactive Analyst Toolkit (5 Columns wrapper) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Toolkit Box 1: Process Efficiency Ratio Calculator */}
          <div className="bg-[#0E0E0E] brutalist-border p-5 text-white">
            <h4 className="text-[10px] font-mono uppercase font-bold text-zinc-400 tracking-widest mb-3 flex items-center gap-1.5">
              <span className="text-[#D1FF00]">🔧</span> Interactive PER Formula Bench
            </h4>
            <p className="text-xs text-zinc-400 mb-4 font-mono">
              Calculate the **Process Efficiency Ratio** to isolate operational waste time.
            </p>

            <div className="space-y-3.5 bg-[#0A0A0A] p-4 brutalist-border font-mono text-xs">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Active Work (h)</label>
                <input 
                  type="number" 
                  value={calcActive}
                  onChange={(e) => setCalcActive(Math.max(0.1, Number(e.target.value)))}
                  className="w-full bg-[#0F0F0F] border border-[#333333] p-1.5 text-xs outline-none focus:border-[#D1FF00] text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Queue / Wait Delays (h)</label>
                <input 
                  type="number" 
                  value={calcWait}
                  onChange={(e) => setCalcWait(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-[#0F0F0F] border border-[#333333] p-1.5 text-xs outline-none focus:border-[#D1FF00] text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Approval Block Times (h)</label>
                <input 
                  type="number" 
                  value={calcApprove}
                  onChange={(e) => setCalcApprove(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-[#0F0F0F] border border-[#333333] p-1.5 text-xs outline-none focus:border-[#D1FF00] text-white"
                />
              </div>

              <div className="pt-3 border-t border-[#222222] flex items-center justify-between">
                <div>
                  <span className="block text-[9px] uppercase font-bold text-zinc-500">Process Ratio</span>
                  <span className="text-base font-black text-[#D1FF00]">{calculatedPer}%</span>
                </div>
                <div className="text-right">
                  <span className="block text-[9px] uppercase font-bold text-zinc-500">Diagnostic</span>
                  <span className={`text-[10px] font-bold border px-1.5 py-0.5 ${Number(calculatedPer) < 15 ? 'text-rose-500 border-rose-500/30 bg-rose-500/5' : 'text-[#D1FF00] border-[#D1FF00]/30 bg-[#D1FF00]/5'}`}>
                    {Number(calculatedPer) < 15 ? 'HIGH WASTE' : 'STREAMLINED'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Toolkit Box 2: Root Cause Interactive Fishbone (5 Whys) */}
          <div className="bg-[#0E0E0E] brutalist-border p-5 text-zinc-200">
            <h4 className="text-[10px] font-mono uppercase font-bold text-zinc-400 tracking-widest mb-3 flex items-center gap-1.5">
              <span className="text-[#D1FF00]">🎏</span> Interactive 5-Whys Fishbone Tool
            </h4>
            <p className="text-xs text-zinc-400 mb-4 font-mono">
              Investigate structural errors rather than stopping at temporary operational symptoms. Select a standard domain:
            </p>

            <div className="flex gap-2 mb-4 bg-[#0A0A0A] p-1 border border-[#222222] font-mono">
              <button 
                onClick={() => setActiveFiveWhy('hire')}
                className={`flex-1 text-[9px] font-bold uppercase py-1.5 transition-all cursor-pointer rounded-none ${
                  activeFiveWhy === 'hire' ? 'bg-[#D1FF00] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                IT Onboarding
              </button>
              <button 
                onClick={() => setActiveFiveWhy('credit')}
                className={`flex-1 text-[9px] font-bold uppercase py-1.5 transition-all cursor-pointer rounded-none ${
                  activeFiveWhy === 'credit' ? 'bg-[#D1FF00] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                AP Invoicing
              </button>
            </div>

            {activeFiveWhy === 'hire' ? (
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2 border-l-2 border-[#D1FF00] bg-zinc-900/40">
                  <span className="text-[9px] text-zinc-500 block font-bold">1-WHY (SYMPTOM)</span>
                  <p className="text-zinc-200">New hire hardware and laptop configuration takes 96+ waiting hours.</p>
                </div>
                <div className="p-2 border-l-2 border-zinc-400 bg-zinc-900/40 ml-2">
                  <span className="text-[9px] text-zinc-500 block font-bold">2-WHY</span>
                  <p className="text-zinc-300">The IT engineer receives onboarding tickets with high delays and incorrect specs.</p>
                </div>
                <div className="p-2 border-l-2 border-zinc-500 bg-zinc-900/40 ml-4">
                  <span className="text-[9px] text-zinc-500 block font-bold">3-WHY</span>
                  <p className="text-zinc-350">Managers submit HR requests with loose configurations through custom email notes.</p>
                </div>
                <div className="p-2 border-l-2 border-zinc-600 bg-zinc-900/40 ml-6">
                  <span className="text-[9px] text-zinc-500 block font-bold">4-WHY</span>
                  <p className="text-zinc-400">The Applicant Tracking System doesn't link with the HRIS database or Active Directory.</p>
                </div>
                <div className="p-2 border-l-2 border-[#D1FF00] bg-[#D1FF00]/5 ml-8">
                  <span className="text-[9px] text-[#D1FF00] block font-bold">5-WHY (ROOT CAUSE)</span>
                  <p className="text-[#D1FF00] font-bold">Onboarding design is split across unintegrated systems without a unified sync directory orchestration.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2 border-l-2 border-amber-500 bg-zinc-900/40">
                  <span className="text-[9px] text-zinc-500 block font-bold">1-WHY (SYMPTOM)</span>
                  <p className="text-zinc-200">Over 18% of invoices matched in accounts payable require complete rework.</p>
                </div>
                <div className="p-2 border-l-2 border-amber-400 bg-zinc-900/40 ml-2">
                  <span className="text-[9px] text-zinc-500 block font-bold">2-WHY</span>
                  <p className="text-zinc-350">Data entry clerks face manual transcription discrepancies between POs, receipts, and invoices.</p>
                </div>
                <div className="p-2 border-l-2 border-amber-300 bg-zinc-900/40 ml-4">
                  <span className="text-[9px] text-zinc-500 block font-bold">3-WHY</span>
                  <p className="text-zinc-400">There is no digital verification tool, forcing staff to compare printed spreadsheets side-by-side.</p>
                </div>
                <div className="p-2 border-l-2 border-amber-200 bg-zinc-900/40 ml-6">
                  <span className="text-[9px] text-zinc-500 block font-bold">4-WHY</span>
                  <p className="text-zinc-500">Procurement records exist in a different legacy AS400 terminal database compared to Accounting.</p>
                </div>
                <div className="p-2 border-l-2 border-[#D1FF00] bg-[#D1FF00]/5 ml-8">
                  <span className="text-[9px] text-[#D1FF00] block font-bold">5-WHY (ROOT CAUSE)</span>
                  <p className="text-[#D1FF00] font-bold">The business relies on manual email chains for validation to avoid upgrading core integrated ERP licenses.</p>
                </div>
              </div>
            )}
          </div>
          
        </div>
      </div>

      {/* SIPOC Blueprint Section */}
      <div className="bg-[#0E0E0E] brutalist-border p-5 text-white text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-[#222222] gap-4">
          <div className="font-mono">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">Process Boundary mapping (SIPOC Diagram)</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Understand high-level handoffs and scope locks for strategic business streams.</p>
          </div>
          <div className="flex gap-2 font-mono">
            <button 
              onClick={() => setSipocIndex(0)}
              className={`text-[10px] font-bold uppercase px-3 py-1 transition-all cursor-pointer rounded-none border ${
                sipocIndex === 0 ? 'bg-[#D1FF00] text-black border-transparent' : 'bg-[#0A0A0A] border-[#333333] text-zinc-400 hover:text-white'
              }`}
            >
              Order-to-Cash (O2C)
            </button>
            <button 
              onClick={() => setSipocIndex(1)}
              className={`text-[10px] font-bold uppercase px-3 py-1 transition-all cursor-pointer rounded-none border ${
                sipocIndex === 1 ? 'bg-[#D1FF00] text-black border-transparent' : 'bg-[#0A0A0A] border-[#333333] text-zinc-400 hover:text-white'
              }`}
            >
              Hire-to-Onboard (H2R)
            </button>
          </div>
        </div>

        {/* 5 Box SIPOC Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
          {/* Suppliers */}
          <div className="bg-[#0A0A0A] p-4 brutalist-border">
            <div className="text-[10px] font-mono font-bold text-[#D1FF00] uppercase tracking-widest border-b border-[#222222] pb-1.5 flex items-center gap-1">
              Suppliers
            </div>
            <ul className="mt-3.5 space-y-2 text-zinc-300 text-xs font-mono">
              {currentSipoc.suppliers.map((item, id) => (
                <li key={id} className="bg-[#0F0F0F] p-2 border border-[#222222] flex items-center gap-1">
                  <span className="text-[#D1FF00]">■</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Inputs */}
          <div className="bg-[#0A0A0A] p-4 brutalist-border">
            <div className="text-[10px] font-mono font-bold text-[#D1FF00] uppercase tracking-widest border-b border-[#222222] pb-1.5 flex items-center gap-1">
              Inputs
            </div>
            <ul className="mt-3.5 space-y-2 text-zinc-300 text-xs font-mono">
              {currentSipoc.inputs.map((item, id) => (
                <li key={id} className="bg-[#0F0F0F] p-2 border border-[#222222] flex items-center gap-1">
                  <span className="text-[#D1FF00]">■</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Process */}
          <div className="bg-[#0F0F0F] p-4 brutalist-border">
            <div className="text-[10px] font-mono font-bold text-[#D1FF00] uppercase tracking-widest border-b border-[#222222] pb-1.5 flex items-center gap-1">
              Process Flow
            </div>
            <ul className="mt-3.5 space-y-2 text-zinc-300 text-[10px] font-mono">
              {currentSipoc.process.map((item, id) => (
                <li key={id} className="bg-[#0A0A0A] p-2 border border-[#222222] flex items-center justify-between font-bold">
                  <span>{id+1}. {item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outputs */}
          <div className="bg-[#0A0A0A] p-4 brutalist-border">
            <div className="text-[10px] font-mono font-bold text-[#D1FF00] uppercase tracking-widest border-b border-[#222222] pb-1.5 flex items-center gap-1">
              Outputs
            </div>
            <ul className="mt-3.5 space-y-2 text-zinc-300 text-xs font-mono">
              {currentSipoc.outputs.map((item, id) => (
                <li key={id} className="bg-[#0F0F0F] p-2 border border-[#222222] flex items-center gap-1">
                  <span className="text-[#D1FF00]">■</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Customers */}
          <div className="bg-[#0A0A0A] p-4 brutalist-border">
            <div className="text-[10px] font-mono font-bold text-[#D1FF00] uppercase tracking-widest border-b border-[#222222] pb-1.5 flex items-center gap-1">
              Customers
            </div>
            <ul className="mt-3.5 space-y-2 text-zinc-300 text-xs font-mono">
              {currentSipoc.customers.map((item, id) => (
                <li key={id} className="bg-[#0F0F0F] p-2 border border-[#222222] flex items-center gap-1">
                  <span className="text-[#D1FF00]">■</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Metrics breakdown card */}
      <div className="bg-[#0E0E0E] brutalist-border p-5 text-white text-left">
        <div className="pb-4 border-b border-[#222222] font-mono">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white">Analyst Metrics & Mathematical Formulas</h3>
          <p className="text-[10px] text-zinc-500 mt-0.5">Core metrics utilized to model efficiencies and structure return calculations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {METHODOLOGY_METRICS.map((m, idx) => (
            <div key={idx} className="bg-[#0A0A0A] border border-[#222222] p-4 hover:bg-zinc-900/65 transition-colors font-mono">
              <span className="block font-bold text-white text-xs uppercase tracking-wider">{m.name}</span>
              <span className="inline-block mt-1 font-mono text-[9px] text-[#D1FF00] bg-[#D1FF00]/10 px-2 py-0.5 border border-[#D1FF00]/20">
                Formula: {m.formula}
              </span>
              <p className="text-[10px] text-zinc-400 mt-2.5 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
