import React, { useState } from 'react';
import { 
  FolderGit2, Copy, Check, Linkedin, FileCode, Sparkles, ClipboardCheck, 
  HelpCircle, Eye, Image as ImageIcon, Send, ArrowRight
} from 'lucide-react';

export default function PortfolioTab() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Portfolio items
  const onLineResume = "Led end-to-end diagnostic analysis of 100 enterprise process logs across O2C, P2P, and H2R workflows; identified approval loop bottlenecks and proposed RPA/API integrations projecting $18K+ in monthly cost savings and 60% cycle time reduction.";
  
  const multilineResume = `• Analyzed 100 high-fidelity transactional records across Order-to-Cash, Procure-to-Pay, and Hire-to-Onboard workflows to isolate operational friction using Six Sigma methodologies.
• Process-mapped "As-Is" swimlanes, calculating Process Efficiency Ratios (PER) indicating that approval stages contributed 70% of downstream latencies.
• Formulated strategic "To-Be" optimized proposals using Zapier API triggers and UIPath RPA rules, targeting a 60% cycle time compression and $18,000+ projected monthly cost-avoidance.
• Engineered interactive KPI tracking dashboards using React and Recharts to hold operational SLAs and reduce ticket error reworks.`;

  const atsResume = `BUSINESS PROCESS IMPROVEMENT PROJECT | Business Analyst Case Study
• Analyzed operational bottlenecks across 100 enterprise transactional logs in Order-to-Cash (O2C) and Hire-to-Retire (H2R), diagnosing process efficiencies under the DMAIC framework.
• Modeled As-Is and To-Be swimlanes, proving that manual senior credit appraisals accounted for 75% of O2C delays.
• Proposed automated 3-way invoice matching and Active Directory provisioning APIs, forecasting $18,000/mo. savings and sashing cycle-times from 72h down to 24h.
• Built interactive business intelligence dashboards using Recharts to visualize SLA achievement, error rates, and queue volumes.`;

  const repoStructure = `business-process-mapping-case-study/
├── data/
│   └── process_records_100_logs.csv         # Raw CSV Dataset
├── mapping/
│   ├── as_is_workflow_map.pdf               # Swimlane diagram (As-Is)
│   └── to_be_optimized_map.pdf              # Re-engineered diagram (To-Be)
├── analysis/
│   └── process_roi_calculator.xlsx          # Excel file with Pivot tables & ROI model
├── documentation/
│   └── Business_Recommendation_Report.pdf    # Complete corporate analysis paper
├── assets/
│   └── dashboard_screenshot.png             # Visual dashboard capture
├── .gitignore
└── README.md                                # Polished project overview`;

  const linkedinProfessional = `🚀 I'm excited to share my latest portfolio project: a deep-dive "Business Process Mapping & Optimization Case Study" designed around real-world enterprise operations!

Through this project, I stepped into the shoes of a lead Operations Analyst to diagnose systemic friction across 100 transaction records in Order-to-Cash (O2C), Procure-to-Pay (P2P), and Onboarding workflows.

Key Achievements:
📊 Modeled detailed "As-Is" workflows and isolated severe delays in Finance Credit Appraisals and IT setups using the Six Sigma DMAIC framework.
🕒 Proved that while active work only took ~4 hours, manual approval and wait queues introduced over 70% of complete pipeline latency.
💡 Engineered a "To-Be" future state leveraging OCR document processing and RPA invoice matching, projecting a 60% drop in cycle times.
💰 Calculated an estimated financial savings of over $18,000/month on 100 weekly runs, representing an outstanding operational ROI of +300%.

I also built an interactive React/Recharts dashboard to trace these operational errors in real-time. This case study demonstrates my experience tying detailed data-modeling back to direct business impact.

Check out the full repository and interactive tools in my GitHub portfolio!

#BusinessAnalysis #ProcessMapping #SixSigma #DMAIC #RPA #OperationsAnalytics #ContinuousImprovement #CareerGrowth`;

  const linkedinStudent = `🎓 Bridging the gap between theory and industry reality! Just completed a hands-on "Business Process Mapping & Optimization Case Study" to showcase my skills as a job-ready Business Analyst.

I wanted to work on a project that mimics what major consulting firms (like Deloitte, KPMG, and Accenture) solve daily—optimizing inefficient workflows to save resources and improve SLAs.

What I Did:
1️⃣ Generated and analyzed an operational dataset of 100 process records.
2️⃣ Plotted As-Is flowcharts to reveal where approvals get stuck in manager mailboxes.
3️⃣ Quantified critical metrics including Process Cycle Times, wait delays, and error rework percentages.
4️⃣ Configured an automation-scaling ROI calculator to prove how RPA and systems integrations can save up to $18K/month.
5️⃣ Formulated actionable Business Recommendation slides for c-suite buy-in.

This project gave me deep experience with Six Sigma PER metrics, SIPOC maps, and business intelligence layout structures.

Would love to hear feedback from senior BAs and managers on my dashboard layouts and optimization logic! Fully uploaded on GitHub and ready for recruitment reviews.

#BusinessAnalyst #EntryLevelJobs #ProcessImprovement #DataAnalytics #GitHubPortfolio #LinkedInPersonalBranding #OperationsMgmt`;

  const imagePrompt = `Industrial dashboard screenshot mockup, Consulting style corporate theme, executive business intelligence layout. Ultra-modern web application interface, deep slate-blue background palette with bright white panels, neon sky-blue and emerald green chart lines. Top section features five elegant KPI cards with minimal icons. Middle section displays two primary charts: a stacked vertical column bar chart mapping bottleneck wait queues in light amber vs work hours, and an elegant donut status chart reflecting compliance metrics. Highly clean typography using Space Grotesk, precise negative space margins, no device frames or background noise, high fidelity UI concept image.`;

  return (
    <div className="space-y-8 pb-12 text-left">
      
      {/* Upper informational note */}
      <div className="bg-[#0F0F0F] brutalist-border p-6 text-white">
        <h2 className="text-lg font-bold uppercase tracking-widest text-[#D1FF00] flex items-center gap-2">
          <FolderGit2 className="text-[#D1FF00] w-5 h-5" />
          Job-Ready Portfolio Showcase Booster
        </h2>
        <p className="text-xs text-zinc-400 mt-1 font-mono">
          Everything you need to showcase this project to potential recruiters, hiring managers, and industry peers. Copy ATS-friendly resume lines, set up your GitHub repository, and launch structured LinkedIn posts with high exposure.
        </p>
      </div>

      {/* Grid: Resume Lines + Directory Model */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Area: Resume Builder (7 Columns) */}
        <div className="lg:col-span-7 bg-[#0E0E0E] brutalist-border p-5 text-white space-y-6">
          <div className="pb-3 border-b border-[#222222] font-mono">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-1.5">
              <span>📝</span> Resume-Ready Project Bullet Points
            </h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Copy these pre-formatted descriptions directly into your CV based on your section constraints.</p>
          </div>

          {/* 1. Concise One-Liner */}
          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Concise One-Line Version</span>
              <button 
                onClick={() => copyToClipboard(onLineResume, 'oneline')}
                className="inline-flex items-center gap-1 text-[10px] text-[#D1FF00] hover:text-white font-bold cursor-pointer transition-colors"
              >
                {copiedText === 'oneline' ? <Check className="w-3.5 h-3.5 text-[#D1FF00]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText === 'oneline' ? 'Copied' : 'Copy bullet'}
              </button>
            </div>
            <p className="text-xs bg-[#0F0F0F] text-zinc-300 p-3 border border-[#222222] leading-relaxed">
              {onLineResume}
            </p>
          </div>

          {/* 2. Comprehensive 2-3 Line Version */}
          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Detailed Multi-Bullet Version</span>
              <button 
                onClick={() => copyToClipboard(multilineResume, 'multiline')}
                className="inline-flex items-center gap-1 text-[10px] text-[#D1FF00] hover:text-white font-bold cursor-pointer transition-colors"
              >
                {copiedText === 'multiline' ? <Check className="w-3.5 h-3.5 text-[#D1FF00]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText === 'multiline' ? 'Copied' : 'Copy bullets'}
              </button>
            </div>
            <pre className="text-xs bg-[#0F0F0F] text-zinc-300 p-3 border border-[#222222] leading-relaxed whitespace-pre-wrap font-mono">
              {multilineResume}
            </pre>
          </div>

          {/* 3. ATS-Friendly Version */}
          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider flex items-center gap-1">
                ATS-Optimized Scanner Version <Sparkles className="w-3 h-3 text-[#D1FF00]" />
              </span>
              <button 
                onClick={() => copyToClipboard(atsResume, 'ats')}
                className="inline-flex items-center gap-1 text-[10px] text-[#D1FF00] hover:text-white font-bold cursor-pointer transition-colors"
              >
                {copiedText === 'ats' ? <Check className="w-3.5 h-3.5 text-[#D1FF00]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText === 'ats' ? 'Copied' : 'Copy bullets'}
              </button>
            </div>
            <pre className="text-xs bg-[#0F0F0F] text-zinc-300 p-3 border border-[#222222] leading-relaxed whitespace-pre-wrap font-mono">
              {atsResume}
            </pre>
            <span className="block text-[9px] text-[#D1FF00] mt-1 font-mono italic">
              *Pro-tip: This representation includes crucial keywords (DMAIC, O2C, KPI, SLA, RPA, to-be modeling) regularly queried by recruiters scanning databases.
            </span>
          </div>

        </div>

        {/* Right Area: GitHub Repo Architecture (5 Columns) */}
        <div className="lg:col-span-5 bg-[#0E0E0E] brutalist-border p-5 text-white space-y-4 flex flex-col justify-between">
          <div className="pb-3 border-b border-[#222222] font-mono">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D1FF00] flex items-center gap-1.5">
              <span>📂</span> GitHub Folder Structure
            </h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Structure your uploaded repository as follows to project maximum professional cleanliness.</p>
          </div>

          <pre className="text-[11px] font-mono bg-[#0A0A0A] text-[#D1FF00] p-4 border border-[#222222] flex-1 leading-relaxed">
            {repoStructure}
          </pre>

          <button 
            onClick={() => copyToClipboard(repoStructure, 'structure')}
            className="w-full bg-[#0F0F0F] border border-[#222222] hover:bg-[#151515] text-[#D1FF00] text-xs font-mono font-bold py-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer rounded-none uppercase tracking-wider"
          >
            {copiedText === 'structure' ? <Check className="w-4 h-4 text-[#D1FF00]" /> : <Copy className="w-4 h-4" />}
            {copiedText === 'structure' ? 'Copied Structure' : 'Copy Structure Schema'}
          </button>
        </div>

      </div>

      {/* GitHub Tutorial Step-by-Step Guidance */}
      <div className="bg-[#0E0E0E] brutalist-border p-5 text-white">
        <div className="pb-4 border-b border-[#222222] font-mono">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white">Uploading Your Project on GitHub: Step-by-Step Walkthrough</h3>
          <p className="text-[10px] text-zinc-500 mt-0.5">How to structure, upload, and format the project portfolio so recruiters treat it as a genuine corporate asset.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="bg-[#0A0A0A] p-4 border border-[#222222] font-mono">
            <span className="text-[9px] uppercase font-bold text-[#D1FF00] bg-[#D1FF00]/10 px-2 py-0.5 border border-[#D1FF00]/20">Step 1</span>
            <h4 className="text-xs font-bold text-white mt-2.5 uppercase tracking-wider">Prepare Source Files</h4>
            <ul className="text-[10px] text-zinc-400 mt-2 space-y-1">
              <li>• Pull down your generated CSV file.</li>
              <li>• Package your As-Is / To-Be PDFs.</li>
              <li>• Document Excel pivot dashboards.</li>
            </ul>
          </div>

          <div className="bg-[#0A0A0A] p-4 border border-[#222222] font-mono">
            <span className="text-[9px] uppercase font-bold text-[#D1FF00] bg-[#D1FF00]/10 px-2 py-0.5 border border-[#D1FF00]/20">Step 2</span>
            <h4 className="text-xs font-bold text-white mt-2.5 uppercase tracking-wider">Create Repository</h4>
            <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">
              Name: <span className="font-mono text-white font-bold bg-[#141414] border border-[#333333] px-1 py-0.5">business-process-mapping-case-study</span>. Include description and select raw `.gitignore`.
            </p>
          </div>

          <div className="bg-[#0A0A0A] p-4 border border-[#222222] font-mono">
            <span className="text-[9px] uppercase font-bold text-[#D1FF00] bg-[#D1FF00]/10 px-2 py-0.5 border border-[#D1FF00]/20">Step 3</span>
            <h4 className="text-xs font-bold text-white mt-2.5 uppercase tracking-wider">Upload and Commit</h4>
            <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">
              Drill files into the respective folders (`data/`, `analysis/`). Write clear structured commit messages like "feat: upload baseline process dataset".
            </p>
          </div>

          <div className="bg-[#0A0A0A] p-4 border border-[#222222] font-mono">
            <span className="text-[9px] uppercase font-bold text-[#D1FF00] bg-[#D1FF00]/10 px-2 py-0.5 border border-[#D1FF00]/20">Step 4</span>
            <h4 className="text-xs font-bold text-white mt-2.5 uppercase tracking-wider">Publish & Host</h4>
            <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">
              Set GitHub pages or add the active URL of this live deployed applet to your repository header so reviewers can interact with the mock-sliders!
            </p>
          </div>
        </div>
      </div>

      {/* GitHub Checklist and File Guidance */}
      <div className="bg-[#0E0E0E] brutalist-border p-5 text-white grid grid-cols-1 md:grid-cols-2 gap-6 font-mono">
        <div>
          <h4 className="text-[10px] uppercase font-extrabold text-[#D1FF00] tracking-widest mb-3">📦 Checkpoint: File Upload Mandates</h4>
          <ul className="space-y-2 text-[11px] text-zinc-300">
            <li className="flex items-start gap-2">
              <span className="text-[#D1FF00] font-bold">■</span>
              <span><strong>Raw Dataset:</strong> Include our procedurally-generated 100 process records in `.csv` or `.xlsx` format.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#D1FF00] font-bold">■</span>
              <span><strong>Documentation:</strong> Upload the highly detailed executive business recommendation paper.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#D1FF00] font-bold">■</span>
              <span><strong>Mapping Files:</strong> Save explicit flowchart images mapping cross-departmental operations.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#D1FF00] font-bold">■</span>
              <span><strong>Screenshots:</strong> Upload visual captures of this application's charts for instant README impact.</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase font-extrabold text-[#D1FF00] tracking-widest mb-3">🎨 Professional Layout Guidelines</h4>
          <div className="text-[11px] text-zinc-300 space-y-2 leading-relaxed">
            <p><strong>Top Section:</strong> Place 4-5 core KPI cards centered. Keeps crucial metric thresholds (cycle times, compliance) immediately scan-ready.</p>
            <p><strong>Middle Section:</strong> Focus on dynamic horizontal stacked bar charts to map active vs idle bottlenecks. Paired on the right with a pie chart representing volume categories.</p>
            <p><strong>Bottom Section:</strong> Embed a searchable records database alongside re-engineering sliders. This allows reviewers to interact directly and calculate their own customized ROIs.</p>
          </div>
        </div>
      </div>

      {/* LinkedIn Generation Area */}
      <div className="bg-[#0E0E0E] brutalist-border p-5 text-white">
        <div className="pb-3 border-b border-[#222222] font-mono">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D1FF00] flex items-center gap-1">
              <Linkedin className="text-[#D1FF00] w-4 h-4" /> Comprehensive LinkedIn Content Generator
            </h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Generate highly engaging, high-reach summaries optimized for LinkedIn's feed algorithm.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Post Selection 1 */}
          <div className="bg-[#0A0A0A] p-4 border border-[#222222] flex flex-col justify-between font-mono">
            <div>
              <span className="text-[9px] text-[#D1FF00] uppercase font-bold tracking-widest block mb-2">Category: Professional / Consultant Variant</span>
              <p className="text-[10px] text-zinc-400 italic mb-4">Focuses on business terminology, DMAIC framework execution, modeling outputs, and mathematical cost optimization metrics.</p>
            </div>
            <pre className="text-xs bg-[#0F0F0F] text-zinc-300 p-3 h-[240px] overflow-y-auto border border-[#333333] leading-relaxed whitespace-pre-wrap font-sans mb-4 scrollbar-brutalist">
              {linkedinProfessional}
            </pre>
            <button 
              onClick={() => copyToClipboard(linkedinProfessional, 'linkedinprof')}
              className="w-full bg-[#121212] hover:bg-[#D1FF00] hover:text-black border border-[#222222] text-[#D1FF00] text-[10px] uppercase font-bold py-2.5 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              {copiedText === 'linkedinprof' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedText === 'linkedinprof' ? 'Copied Post Content' : 'Copy Professional Post'}
            </button>
          </div>

          {/* Post Selection 2 */}
          <div className="bg-[#0A0A0A] p-4 border border-[#222222] flex flex-col justify-between font-mono">
            <div>
              <span className="text-[9px] text-[#D1FF00] uppercase font-bold tracking-widest block mb-2">Category: Student / Career Transition Variant</span>
              <p className="text-[10px] text-zinc-400 italic mb-4">Focuses on continuous learning, operational exploration, benchmarking, resume building, and soliciting expert reviews.</p>
            </div>
            <pre className="text-xs bg-[#0F0F0F] text-zinc-300 p-3 h-[240px] overflow-y-auto border border-[#333333] leading-relaxed whitespace-pre-wrap font-sans mb-4 scrollbar-brutalist">
              {linkedinStudent}
            </pre>
            <button 
              onClick={() => copyToClipboard(linkedinStudent, 'linkedinstu')}
              className="w-full bg-[#121212] hover:bg-[#D1FF00] hover:text-black border border-[#222222] text-[#D1FF00] text-[10px] uppercase font-bold py-2.5 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              {copiedText === 'linkedinstu' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedText === 'linkedinstu' ? 'Copied Post Content' : 'Copy Student Post'}
            </button>
          </div>
        </div>
      </div>

      {/* AI Image Generation Prompt */}
      <div className="bg-[#0F0F0F] border border-[#D1FF00]/40 p-5 text-white">
        <h4 className="text-xs uppercase font-extrabold text-[#D1FF00] tracking-widest mb-2 flex items-center gap-1.5 font-mono">
          <ImageIcon className="w-4 h-4 text-[#D1FF00]" /> AI Image Generator Prompt (Portfolio Banner)
        </h4>
        <p className="text-xs text-zinc-400 leading-relaxed mb-3 font-mono">
          Need a stunning banner or visual thumbnail for your GitHub readme or LinkedIn post? Copy and paste this prompt into any AI image generator to produce a consulting-style mockup dashboard.
        </p>

        <div className="bg-[#0A0A0A] border border-[#222222] p-4 font-mono text-[11px] text-zinc-300 leading-relaxed relative flex flex-col sm:flex-row gap-4 items-center">
          <p className="flex-1 italic">
            "{imagePrompt}"
          </p>
          <button 
            onClick={() => copyToClipboard(imagePrompt, 'imageprompt')}
            className="bg-[#D1FF00] text-black hover:bg-white text-xs font-mono font-bold px-3 py-1.5 self-end sm:self-center transition-all cursor-pointer flex items-center gap-1 border border-transparent"
          >
            {copiedText === 'imageprompt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedText === 'imageprompt' ? 'Copied' : 'Copy Prompt'}
          </button>
        </div>
      </div>

    </div>
  );
}
