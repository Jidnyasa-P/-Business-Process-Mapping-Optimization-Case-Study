import React, { useState } from 'react';
import { 
  HelpCircle, Eye, EyeOff, CheckCircle2, Award, ChevronLeft, ChevronRight, 
  BookOpen, Star, RefreshCw, CircleHelp 
} from 'lucide-react';
import { InterviewQA } from '../types';

const QAS_DATABASE: InterviewQA[] = [
  {
    id: 1,
    question: "Explain your project",
    answer: "My project is a Business Process Mapping & Optimization Case Study designed to analyze an existing business process, identify inefficiencies, and recommend improvements. I mapped the current process workflow, measured performance metrics such as cycle time, waiting time, error rates, and process costs, and performed bottleneck and root cause analysis. Based on the findings, I designed an optimized process flow and estimated the impact on productivity, cost reduction, and SLA achievement. The project demonstrates how business analysts help organizations improve operational efficiency through structured process improvement.",
    category: "Overview"
  },
  {
    id: 2,
    question: "What is Business Process Mapping?",
    answer: "Business Process Mapping is the visual representation of a workflow showing how activities, decisions, inputs, and outputs move through a process. It helps organizations understand how work is currently performed and identify inefficiencies, bottlenecks, and improvement opportunities.",
    category: "Overview"
  },
  {
    id: 3,
    question: "Why is process optimization important?",
    answer: "Process optimization helps organizations reduce costs, improve productivity, minimize delays, improve customer satisfaction, and increase operational efficiency. Optimized processes allow businesses to deliver better results with fewer resources and less waste.",
    category: "Overview"
  },
  {
    id: 4,
    question: "What business analysis techniques did you use in this project?",
    answer: "I used stakeholder analysis, process mapping, SIPOC analysis, bottleneck analysis, root cause analysis, gap analysis, KPI analysis, and cost-benefit analysis. These techniques helped identify process inefficiencies and develop improvement recommendations.",
    category: "Techniques"
  },
  {
    id: 5,
    question: "What KPIs did you use in this project?",
    answer: "I used KPIs such as Process Cycle Time, Waiting Time, Approval Time, Process Cost, SLA Achievement %, Error Rate %, Rework Rate %, Productivity %, and Customer Complaint Rate. These KPIs help measure process performance and identify areas requiring improvement.",
    category: "Metrics"
  },
  {
    id: 6,
    question: "How did you identify process bottlenecks?",
    answer: "I analyzed cycle times, waiting times, approval delays, and task completion rates. Activities that consistently caused delays or accumulated large work queues were identified as bottlenecks because they slowed down the overall process flow.",
    category: "Techniques"
  },
  {
    id: 7,
    question: "What business insights did you derive from the case study?",
    answer: "I identified activities causing excessive delays, departments with lower productivity, high-cost process steps, major sources of rework, and recurring SLA violations. These insights helped prioritize improvement initiatives and estimate potential cost savings.",
    category: "Application"
  },
  {
    id: 8,
    question: "How would a company use this project in real life?",
    answer: "Companies can use this project to improve operational efficiency, reduce process costs, improve customer satisfaction, and increase employee productivity. Management can use the findings to redesign workflows, automate repetitive tasks, and allocate resources more effectively.",
    category: "Application"
  },
  {
    id: 9,
    question: "What challenges did you face during the project?",
    answer: "One challenge was accurately identifying the root causes behind process delays rather than focusing only on visible symptoms. Another challenge was balancing process efficiency improvements with business constraints such as staffing, compliance requirements, and operational dependencies.",
    category: "Application"
  },
  {
    id: 10,
    question: "What improvements would you make in the future?",
    answer: "I would add process simulation models, workflow automation recommendations, predictive process analytics, and real-time performance monitoring. I would also include automation opportunities using AI and RPA to further improve efficiency and reduce manual effort.",
    category: "Overview"
  }
];

export default function InterviewTab() {
  const [studyMode, setStudyMode] = useState<'list' | 'flashcard'>('list');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  
  // Flashcard state
  const [currentCardIdx, setCurrentCardIdx] = useState<number>(0);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [masteredCards, setMasteredCards] = useState<Set<number>>(new Set());

  const currentCard = QAS_DATABASE[currentCardIdx];

  const handleToggleExpand = (id: number) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const handleToggleMastery = (id: number) => {
    const updated = new Set(masteredCards);
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    setMasteredCards(updated);
  };

  const handleResetPrep = () => {
    setMasteredCards(new Set());
    setCurrentCardIdx(0);
    setShowAnswer(false);
  };

  return (
    <div className="space-y-8 pb-12 text-left">
      
      {/* Tab Banner */}
      <div className="bg-[#0F0F0F] brutalist-border p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-widest text-[#D1FF00] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#D1FF00]" />
              Corporate Interview Preparation Suite
            </h2>
            <p className="text-xs text-zinc-400 mt-1 font-mono">
              Test your knowledge and prepare for corporate screening interviews. Cover the exact questions utilized by recruiters at top-tier firms.
            </p>
          </div>

          <div className="flex bg-[#0A0A0A] p-1 border border-[#222222] self-start md:self-auto font-mono">
            <button 
              onClick={() => setStudyMode('list')}
              className={`text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-none cursor-pointer transition-all ${
                studyMode === 'list' ? 'bg-[#D1FF00] text-black font-extrabold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              All Questions List
            </button>
            <button 
              onClick={() => { setStudyMode('flashcard'); setShowAnswer(false); }}
              className={`text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-none cursor-pointer transition-all ${
                studyMode === 'flashcard' ? 'bg-[#D1FF00] text-black font-extrabold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Flashcard Studio Mode
            </button>
          </div>
        </div>
      </div>

      {studyMode === 'list' ? (
        /* LIST EXPLAINER MODE */
        <div className="space-y-4">
          <div className="flex items-center justify-between font-mono">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-305 flex items-center gap-1.5">
              <span>📋</span> Index of Structural Screening Questions ({QAS_DATABASE.length})
            </h3>
            <span className="text-[10px] text-zinc-400">
              Prepared status: <strong className="text-[#D1FF00] font-mono">{masteredCards.size} / {QAS_DATABASE.length}</strong> reviewed
            </span>
          </div>

          <div className="space-y-2.5">
            {QAS_DATABASE.map((qa) => {
              const isExpanded = expandedId === qa.id;
              const isMaster = masteredCards.has(qa.id);

              let badgeColor = "text-zinc-300 border-[#333333] bg-[#0A0A0A]";
              if (qa.category === "Metrics") badgeColor = "text-amber-400 border-amber-400/20 bg-amber-400/5";
              else if (qa.category === "Techniques") badgeColor = "text-indigo-400 border-indigo-400/20 bg-indigo-400/5";
              else if (qa.category === "Application") badgeColor = "text-[#D1FF00] border-[#D1FF00]/20 bg-[#D1FF00]/5";

              return (
                <div 
                  key={qa.id}
                  className={`bg-[#0E0E0E] transition-all border ${
                    isExpanded ? 'border-[#D1FF00]' : 'border-[#222222] hover:border-[#333333]'
                  }`}
                  id={`qa_card_${qa.id}`}
                >
                  {/* Card Header clickable */}
                  <div 
                    onClick={() => handleToggleExpand(qa.id)}
                    className="p-4 flex items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 flex items-center justify-center text-[10px] font-mono font-bold border ${
                        isMaster ? 'bg-[#D1FF00] border-transparent text-black font-extrabold' : 'bg-[#0F0F0F] border-[#333333] text-zinc-400'
                      }`}>
                        {isMaster ? '✔' : qa.id}
                      </span>
                      <h4 className="text-xs font-bold text-zinc-200 uppercase tracking-wide font-mono leading-snug">{qa.question}</h4>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 font-mono">
                      <span className={`text-[9px] uppercase font-bold border px-1.5 py-0.5 rounded-none ${badgeColor}`}>
                        {qa.category}
                      </span>
                      {isExpanded ? (
                        <EyeOff className="w-4 h-4 text-zinc-500" />
                      ) : (
                        <Eye className="w-4 h-4 text-zinc-500" />
                      )}
                    </div>
                  </div>

                  {/* Card Answer Expand */}
                  {isExpanded && (
                    <div className="px-10 pb-4 pt-1 border-t border-[#222222] bg-[#0A0A0A]">
                      <p className="text-xs text-zinc-300 leading-relaxed font-mono mt-2 whitespace-pre-wrap">
                        {qa.answer}
                      </p>
                      
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#222222] font-mono">
                        <span className="text-[9px] text-[#D1FF00] font-mono uppercase tracking-wider italic">Recommended for recruitment reviews.</span>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleToggleMastery(qa.id); }}
                          className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2.5 py-1 transition-all cursor-pointer rounded-none border ${
                            isMaster 
                              ? 'bg-[#D1FF00] border-transparent text-black font-extrabold' 
                              : 'bg-[#0F0F0F] border-[#333333] text-zinc-300 hover:text-[#D1FF00]'
                          }`}
                        >
                          {isMaster ? '✓ Reviewed' : 'Mark Reviewed'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* FLASHCARD GAMIFIED MODE */
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between font-mono">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-1">
              <span>🗂</span> Flashcard Study Board
            </h3>
            <button 
              onClick={handleResetPrep}
              className="inline-flex items-center gap-1.5 text-[9px] text-rose-500 font-bold hover:text-[#D1FF00] uppercase tracking-wider transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Prep Tracker
            </button>
          </div>

          {/* Flashcard container with height limits */}
          <div className="bg-[#0E0E0E] brutalist-border p-6 text-zinc-100 min-h-[300px] flex flex-col justify-between rounded-none text-left">
            
            {/* Upper sector */}
            <div className="flex items-center justify-between border-b border-[#222222] pb-3 font-mono">
              <span className="text-[9px] font-mono text-[#D1FF00] font-bold uppercase tracking-widest bg-zinc-950 px-2 py-0.5 border border-[#222222]">
                Card {currentCardIdx + 1} of {QAS_DATABASE.length} | {currentCard.category}
              </span>
              <span className={`text-[9px] font-bold uppercase tracking-widest ${
                masteredCards.has(currentCard.id) ? 'text-[#D1FF00]' : 'text-zinc-500'
              }`}>
                {masteredCards.has(currentCard.id) ? '● REVIEWED' : '○ UNREVIEWED'}
              </span>
            </div>

            {/* Core Card Question and Toggle Answer */}
            <div className="py-8 text-center space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white leading-relaxed font-mono px-4">
                {currentCard.question}
              </h2>

              {!showAnswer ? (
                <button 
                  onClick={() => setShowAnswer(true)}
                  className="bg-[#D1FF00] text-black hover:bg-white font-bold font-mono text-[10px] uppercase tracking-wider px-5 py-2.5 cursor-pointer transition-all border border-transparent mt-4 rounded-none"
                  id="show_answer_btn"
                >
                  Reveal Prepared Answer
                </button>
              ) : (
                <div className="bg-zinc-950 border border-[#222222] p-4 text-left max-h-[160px] overflow-y-auto mt-4 text-[11px] text-zinc-300 leading-relaxed font-mono scrollbar-brutalist">
                  {currentCard.answer}
                </div>
              )}
            </div>

            {/* Lower buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-[#222222] mt-4 font-mono">
              <button
                onClick={() => { handleToggleMastery(currentCard.id); }}
                className={`text-[10px] uppercase tracking-wider px-3.5 py-1.5 border font-bold transition-all cursor-pointer rounded-none ${
                  masteredCards.has(currentCard.id)
                    ? 'bg-[#D1FF00]/10 border-[#D1FF00]/20 text-[#D1FF00]'
                    : 'bg-zinc-950 border-[#222222] text-zinc-400 hover:text-white'
                }`}
              >
                {masteredCards.has(currentCard.id) ? '✔ Reviewed' : 'Mark Reviewed'}
              </button>

              <div className="flex gap-2">
                <button 
                  onClick={() => { setCurrentCardIdx(prev => Math.max(0, prev - 1)); setShowAnswer(false); }}
                  disabled={currentCardIdx === 0}
                  className="bg-zinc-950 hover:bg-zinc-900 text-zinc-400 border border-[#222222] hover:text-[#D1FF00] disabled:opacity-20 p-2 cursor-pointer transition-all rounded-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => { setCurrentCardIdx(prev => Math.min(QAS_DATABASE.length - 1, prev + 1)); setShowAnswer(false); }}
                  disabled={currentCardIdx === QAS_DATABASE.length - 1}
                  className="bg-zinc-950 hover:bg-zinc-900 text-zinc-400 border border-[#222222] hover:text-[#D1FF00] disabled:opacity-20 p-2 cursor-pointer transition-all rounded-none"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Prep Metrics Score */}
          <div className="bg-[#0E0E0E] brutalist-border p-5 flex items-center justify-between text-xs text-zinc-300 font-mono rounded-none">
            <span className="font-bold text-white uppercase tracking-wider flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-[#D1FF00]" /> Prep Completion Bar
            </span>
            <div className="flex items-center gap-3 flex-1 max-w-[280px] ml-4">
              <div className="h-2 bg-[#0A0A0A] border border-[#222222] rounded-none flex-1 overflow-hidden">
                <div 
                  className="h-full bg-[#D1FF00] transition-all duration-300" 
                  style={{ width: `${(masteredCards.size / QAS_DATABASE.length) * 100}%` }}
                ></div>
              </div>
              <span className="font-mono font-bold text-[#D1FF00]">{Math.round((masteredCards.size / QAS_DATABASE.length) * 100)}%</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
