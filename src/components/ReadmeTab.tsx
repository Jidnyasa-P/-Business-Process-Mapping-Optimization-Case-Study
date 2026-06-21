import React, { useState } from 'react';
import { FileText, Copy, Check, FileCheck, CircleCheck } from 'lucide-react';

export default function ReadmeTab() {
  const [copied, setCopied] = useState<boolean>(false);

  const rawMarkdown = `# Business Process Mapping & Optimization Case Study

An industry-focused, job-ready Business Analyst portfolio project detailing the diagnostic analysis, documentation, mapping, and optimization of critical corporate enterprise workflows (Order-to-Cash, Procure-to-Pay, and Hire-to-Onboard).

---

## 🎯 Project Objective
This case study is designed to demonstrate professional capabilities in **Business Process Management (BPM)** and **Operational Optimization**. The primary objective is to:
1. Identify operational waste, labor friction, and processing bottlenecks in standard "As-Is" enterprise business flows.
2. Formulate data-driven optimization proposals ("To-Be" workflows) leveraging workflow automation, Robotic Process Automation (RPA), and organizational redesign.
3. Quantify the direct business value, SLA achievements, and Return-on-Investment (ROI) of recommended solutions for leadership sign-off.

---

## 💼 Business Problem Statement
Mid-market and enterprise organizations frequently suffer from "organizational debt" in their support and finance pipelines. Teams rely on fragmented, legacy procedures, manual approvals via email chains, and offline data entries, leading to:
* **SLA Breach Rates exceeding 40%** in core credit validations and background screens.
* **Extremely high cycle times** (averaging 72+ hours in manual invoicing matches), limiting scaling capacity.
* **Escalating labor and operational costs** with a cost-per-transaction of over $150 in strategic matching tasks.
* **Customer complaints and drop-offs** caused by multi-day handoff delays across separate departments (Operations, Sales, Finance, IT, and HR).

---

## 📊 Event Logs Dataset & Scope
The analysis is executed on a rich transactional dataset of **100 process instances** across five core pipelines:
* **Order-to-Cash (O2C):** Customer checkout through inventory allocation, logistics dispatch, invoicing, and payment clearing.
* **Procure-to-Pay (P2P):** Requisition collection, supplier bidding, AP audit loops, and balance payments.
* **Hire-to-Retire (H2R):** Background screenings, workspace assignments, and security credential authorizations.
* **Issue-to-Resolution (CS Support):** L1 triage, L2 tech resolution, DevOps hotfixes, and customer surveys.
* **Invoice Processing & Finance:** Ledger synchronization, compliance audits, and multi-cost center sign-offs.

---

## 🗺️ Process Mapping Methodology
* **SIPOC Model:** Placed strict boundary coordinates covering Suppliers, Inputs, Processes, Outputs, and Customers to lock scoping.
* **As-Is Documentation:** Visual routing charts identifying current state, manual handoff points, and multi-day feedback loops.
* **To-Be Process Design:** Re-engineered pipelines featuring digital delegation limits, instant software system synchronization (CRM + ERP + HRIS), and automated digital checkpoints.

---

## 🔍 Analysis Performed
* **Standard Bottleneck Equation:** Calculated Process Efficiency Ratio (PER) comparing active work times against passive delay holds:
  PER = (Active Hours) / (Total Hours) * 100
* **Root Cause Diagnostics:** Employed 5-Whys root-cause drills and Ishikawa fishbone factors to segregate visible operational symptoms from core system failures.
* **Cost-Benefit & ROI:** Financial modeling assessing licensing investments vs consolidated labor overhead reductions.

---

## 💡 Optimization Recommendations
* **Sales-ERP Integrations:** Standardize instant data syncing between CRM and core shipping databases.
* **Accounts Payable RPA:** Deploy robotic automations to auto-match invoices, receipts, and source orders, slashing match errors to <2%.
* **Directory Synchronization Rules:** Trigger auto-provisioning coordinates inside Active Directory profiles on offer-letter completions, bypassing weeks of empty seating latency.

---

## 🖥️ Portfolio Highlights
* Interactive real-time metric dash (Cycle Time, SLA Achievement, Error Ratios).
* Active simulation sliders projecting operational re-engineering ROI, savings, and compliance trends.
* Exportable raw CSV databases containing 100 fully validated process logs.
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12 text-left">
      
      {/* Upper header action */}
      <div className="bg-[#0F0F0F] brutalist-border p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold uppercase tracking-widest text-[#D1FF00] flex items-center gap-2">
            <FileText className="text-[#D1FF00] w-5 h-5" id="readme_icon" />
            Repository README.md Code Explorer
          </h2>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            This detailed guide is already generated at the root of your project files. Inspect the outline or copy the formatted raw Markdown below.
          </p>
        </div>

        <button 
          onClick={handleCopy}
          className="bg-[#D1FF00] text-black hover:bg-white text-xs font-mono font-bold px-4 py-2.5 rounded-none transition-all cursor-pointer border border-transparent self-start md:self-auto uppercase tracking-wider"
          id="copy_readme_btn"
        >
          {copied ? 'Copied Raw Markdown!' : 'Copy Raw README.md'}
        </button>
      </div>

      {/* Structured preview block */}
      <div className="bg-[#0E0E0E] brutalist-border overflow-hidden text-zinc-100 rounded-none">
        <div className="px-5 py-3 border-b border-[#222222] bg-[#0A0A0A] flex items-center justify-between font-mono">
          <span className="text-xs font-bold text-[#D1FF00] uppercase tracking-widest flex items-center gap-1.5">
            <FileCheck className="w-4 h-4 text-[#D1FF00]" /> README.md Formatting Preview
          </span>
          <span className="text-[10px] text-zinc-500">75 Lines | Unicode Standard UTF-8</span>
        </div>

        <div className="p-6 md:p-8 space-y-6 max-h-[600px] overflow-y-auto scrollbar-brutalist">
          <div>
            <h1 className="text-base font-bold uppercase tracking-widest text-[#D1FF00] border-b border-[#222222] pb-3 font-mono">Business Process Mapping & Optimization Case Study</h1>
            <p className="text-xs text-zinc-300 mt-3 leading-relaxed font-mono">
              An industry-focused, job-ready Business Analyst portfolio project detailing the diagnostic analysis, documentation, mapping, and optimization of critical corporate enterprise workflows (Order-to-Cash, Procure-to-Pay, and Hire-to-Onboard).
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider border-b border-[#222222] pb-1.5 flex items-center gap-1 mt-6 font-mono">
              🎯 Project Objective
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed font-mono">
              This case study is designed to demonstrate professional capabilities in <strong className="text-[#D1FF00]">Business Process Management (BPM)</strong> and <strong className="text-[#D1FF00]">Operational Optimization</strong>. The primary objective is to:
            </p>
            <ul className="list-decimal list-inside text-xs text-zinc-300 pl-2 space-y-1.5 font-mono">
              <li>Identify operational waste, labor friction, and processing bottlenecks in standard "As-Is" enterprise business flows.</li>
              <li>Formulate data-driven optimization proposals ("To-Be" workflows) leveraging workflow automation, Robotic Process Automation (RPA), and organizational redesign.</li>
              <li>Quantify the direct business value, SLA achievements, and Return-on-Investment (ROI) of recommended solutions for leadership sign-off.</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider border-[#222222] border-b pb-1.5 flex items-center gap-1 mt-6 font-mono">
              💼 Business Problem Statement
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed font-mono">
              Mid-market and enterprise organizations frequently suffer from "organizational debt" in their support and finance pipelines. Teams rely on fragmented, legacy procedures, manual approvals via email chains, and offline data entries, leading to:
            </p>
            <ul className="list-disc list-inside text-xs text-zinc-300 pl-2 space-y-1.5 font-mono">
              <li><strong className="text-rose-400">SLA Breach Rates exceeding 40%</strong> in core credit validations and background screens.</li>
              <li><strong className="text-rose-400">Extremely high cycle times</strong> (averaging 72+ hours in manual invoicing matches), limiting scaling capacity.</li>
              <li><strong className="text-rose-400">Escalating labor and operational costs</strong> with a cost-per-transaction of over $150 in strategic matching tasks.</li>
              <li><strong className="text-rose-400">Customer complaints and drop-offs</strong> caused by multi-day handoff delays across separate departments (Operations, Sales, Finance, IT, and HR).</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider border-[#222222] border-b pb-1.5 flex items-center gap-1 mt-6 font-mono">
              🗺️ Process Mapping Methodology
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed font-mono">
              The optimization project strictly follows the industry-standard <strong className="text-[#D1FF00]">Six Sigma DMAIC</strong> (Define, Measure, Analyze, Improve, Control) and process modeling paradigms:
            </p>
            <ul className="list-disc list-inside text-xs text-zinc-300 pl-2 space-y-1.5 font-mono">
              <li><strong className="text-[#D1FF00]">SIPOC Model:</strong> Established boundary parameters for each workflow to avoid scope creep.</li>
              <li><strong className="text-[#D1FF00]">As-Is Documentation:</strong> Visual routing charts identifying current state, manual handoff points, and multi-day feedback loops.</li>
              <li><strong className="text-[#D1FF00]">To-Be Process Design:</strong> Re-engineered pipelines featuring digital delegation limits, instant software system synchronization (CRM + ERP + HRIS), and automated digital checkpoints.</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider border-[#222222] border-b pb-1.5 flex items-center gap-1 mt-6 font-mono">
              🔍 Analysis Performed
            </h2>
            <ul className="list-disc list-inside text-xs text-zinc-300 pl-2 space-y-1.5 font-mono">
              <li><strong className="text-[#D1FF00]">Quantitative Bottleneck Analysis:</strong> Isolate points of failure where Process Efficiency Ratios (PER) sink under 15%.</li>
              <li><strong className="text-[#D1FF00]">Root Cause Analysis:</strong> Investigate structural reasons using 5-Whys root-cause drill logic.</li>
              <li><strong className="text-[#D1FF00]">Cost-Benefit Modeling:</strong> Financial calculations of licensing investments vs labor savings.</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider border-[#222222] border-b pb-1.5 flex items-center gap-1 mt-6 font-mono">
              💡 Optimization Recommendations
            </h2>
            <ul className="list-disc list-inside text-xs text-zinc-300 pl-2 space-y-1.5 font-mono">
              <li><strong className="text-[#D1FF00]">Strategic Integration:</strong> Live CRM-ERP API links to bypass manual transcription handoffs.</li>
              <li><strong className="text-[#D1FF00]">AP Robotics:</strong> Unattended automation bots comparing orders and release receipts instantly.</li>
              <li><strong className="text-[#D1FF00]">Directory Security Syncs:</strong> Instant profile provisions inside system servers directly on offer sign-offs.</li>
            </ul>
          </div>

        </div>
      </div>

    </div>
  );
}
