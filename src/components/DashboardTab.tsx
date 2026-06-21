import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { 
  Clock, DollarSign, AlertTriangle, CheckCircle2, Search, Download, Sliders, 
  ArrowUpRight, AlertCircle, RefreshCw, BarChart4, Filter, ChevronLeft, ChevronRight, HelpCircle, Award
} from 'lucide-react';
import { staticProcessRecords, convertToCSV } from '../data/processRecords';
import { ProcessRecord } from '../types';

export default function DashboardTab() {
  // Filters state
  const [selectedProcess, setSelectedProcess] = useState<string>('All');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Table sorting & pagination
  const [sortField, setSortField] = useState<keyof ProcessRecord>('processId');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  // Simulator Sliders State
  const [automationLevel, setAutomationLevel] = useState<number>(0); // 0 to 100 %
  const [delegationLevel, setDelegationLevel] = useState<number>(0); // 0 to 100 %
  const [trainingLevel, setTrainingLevel] = useState<number>(0); // 0 to 100 %

  // List of unique processes, departments and statuses for filters
  const processesList = useMemo(() => {
    const list = new Set(staticProcessRecords.map(r => r.processName));
    return ['All', ...Array.from(list)];
  }, []);

  const departmentsList = useMemo(() => {
    const list = new Set(staticProcessRecords.map(r => r.department));
    return ['All', ...Array.from(list)];
  }, []);

  const statusesList = ['All', 'Completed', 'Delayed', 'Pending Approval', 'Failed'];

  // Filtered dataset for primary views
  const filteredRecords = useMemo(() => {
    return staticProcessRecords.filter(r => {
      const matchProcess = selectedProcess === 'All' || r.processName === selectedProcess;
      const matchDept = selectedDepartment === 'All' || r.department === selectedDepartment;
      const matchStatus = selectedStatus === 'All' || r.processStatus === selectedStatus;
      
      const text = searchTerm.toLowerCase();
      const matchSearch = searchTerm === '' || 
        r.processId.toLowerCase().includes(text) ||
        r.activityName.toLowerCase().includes(text) ||
        r.resourceAssigned.toLowerCase().includes(text) ||
        r.processOwner.toLowerCase().includes(text) ||
        r.department.toLowerCase().includes(text);

      return matchProcess && matchDept && matchStatus && matchSearch;
    });
  }, [selectedProcess, selectedDepartment, selectedStatus, searchTerm]);

  // Calculate Primary Baseline KPIs
  const kpis = useMemo(() => {
    const total = filteredRecords.length;
    if (total === 0) return { avgDuration: 0, slaRate: 0, totalCost: 0, avgErrorRate: 0, productivity: 0 };

    let sumDuration = 0;
    let sumWaiting = 0;
    let sumApproval = 0;
    let slaCount = 0;
    let totalCost = 0;
    let totalVolume = 0;
    let totalCompleted = 0;
    let totalErrors = 0;

    filteredRecords.forEach(r => {
      sumDuration += r.activityDuration;
      sumWaiting += r.waitingTime;
      sumApproval += r.approvalTime;
      if (r.slaAchieved) slaCount++;
      totalCost += r.processCost;
      totalVolume += r.taskVolume;
      totalCompleted += r.tasksCompleted;
      totalErrors += r.errorCount;
    });

    const avgDuration = sumDuration / total;
    const avgWaiting = sumWaiting / total;
    const avgApproval = sumApproval / total;
    const totalCycleTime = avgDuration + avgWaiting + avgApproval;

    return {
      avgDuration: Math.round(avgDuration * 10) / 10,
      avgWaiting: Math.round(avgWaiting * 10) / 10,
      avgApproval: Math.round(avgApproval * 10) / 10,
      avgTotalCycleTime: Math.round(totalCycleTime * 10) / 10,
      slaRate: Math.round((slaCount / total) * 100),
      totalCost,
      avgErrorRate: Math.round((totalErrors / totalVolume) * 1000) / 10,
      productivity: Math.round((totalCompleted / totalVolume) * 100)
    };
  }, [filteredRecords]);

  // Simulator Derived Interactive Metrics
  const simulatedKpis = useMemo(() => {
    // Sliders impact multipliers
    // 1. Automation slashes activity duration by up to 60%, cost by up to 50%, error rate by up to 80%
    const autoScale = automationLevel / 100;
    const durMult = 1 - (autoScale * 0.60);
    const costMult = 1 - (autoScale * 0.45);
    const errorMult = 1 - (autoScale * 0.85);

    // 2. Delegation slashes waiting time by up to 80%, approval time by up to 90%
    const delScale = delegationLevel / 100;
    const waitMult = 1 - (delScale * 0.75);
    const appMult = 1 - (delScale * 0.90);

    // 3. Training enhances completing capacity (reduces errors/reworks) and speeds effort up by 15%
    const trainScale = trainingLevel / 100;
    const trainingSpeedMult = 1 - (trainScale * 0.15);
    const trainingErrorReduction = 1 - (trainScale * 0.40);

    let originalTotalCost = 0;
    let simulatedTotalCost = 0;
    let originalTotalCycleTime = 0;
    let simulatedTotalCycleTime = 0;
    let originalSlaCount = 0;
    let simulatedSlaCount = 0;
    let originalErrors = 0;
    let simulatedErrors = 0;

    staticProcessRecords.forEach(r => {
      originalTotalCost += r.processCost;
      originalTotalCycleTime += r.activityDuration + r.waitingTime + r.approvalTime;

      // Apply modifiers
      const simDuration = Math.max(0.1, r.activityDuration * durMult * trainingSpeedMult);
      const simWaiting = Math.max(0.1, r.waitingTime * waitMult);
      const simApproval = Math.max(0, r.approvalTime * appMult);
      
      const newTotalCycleTime = simDuration + simWaiting + simApproval;
      const newCost = r.processCost * costMult * (0.9 + (1 - trainScale) * 0.1); 

      simulatedTotalCost += newCost;
      simulatedTotalCycleTime += newTotalCycleTime;

      if (r.activityDuration + r.waitingTime + r.approvalTime <= r.slaTarget) {
        originalSlaCount++;
      }
      if (newTotalCycleTime <= r.slaTarget) {
        simulatedSlaCount++;
      }

      const baseErr = r.errorCount;
      const simErr = Math.round(baseErr * errorMult * trainingErrorReduction);
      originalErrors += baseErr;
      simulatedErrors += simErr;
    });

    const averageOriginalCycle = originalTotalCycleTime / staticProcessRecords.length;
    const averageSimulatedCycle = simulatedTotalCycleTime / staticProcessRecords.length;

    const originalSlaRate = (originalSlaCount / staticProcessRecords.length) * 100;
    const simulatedSlaRate = (simulatedSlaCount / staticProcessRecords.length) * 100;

    const monthlyMultiplier = 4.3; // Weekly baseline scales to monthly
    const monthlySavings = (originalTotalCost - simulatedTotalCost) * monthlyMultiplier;
    
    // Simple ROI calculation assuming tool licensing investment of $12,000/month
    const monthlyInvestment = 4500;
    const returnOnInvestment = monthlySavings > 0 
      ? Math.round(((monthlySavings - monthlyInvestment) / monthlyInvestment) * 100) 
      : 0;

    return {
      cycleTimeBefore: Math.round(averageOriginalCycle * 10) / 10,
      cycleTimeAfter: Math.round(averageSimulatedCycle * 10) / 10,
      costBefore: Math.round(originalTotalCost),
      costAfter: Math.round(simulatedTotalCost),
      slaBefore: Math.round(originalSlaRate),
      slaAfter: Math.round(simulatedSlaRate),
      errorsBefore: originalErrors,
      errorsAfter: simulatedErrors,
      monthlySavings: Math.round(monthlySavings),
      estimatedRoi: returnOnInvestment
    };
  }, [automationLevel, delegationLevel, trainingLevel]);

  // Aggregate data for Charts
  // 1. Bottleneck Chart: Cycle breakdown per Process Type
  const bottleneckChartData = useMemo(() => {
    const processes = Array.from(new Set(staticProcessRecords.map(r => r.processName)));
    
    return processes.map(name => {
      const recordsOfProc = staticProcessRecords.filter(r => r.processName === name);
      let sumActive = 0;
      let sumWait = 0;
      let sumApprove = 0;

      recordsOfProc.forEach(r => {
        sumActive += r.activityDuration;
        sumWait += r.waitingTime;
        sumApprove += r.approvalTime;
      });

      const count = recordsOfProc.length || 1;
      return {
        name: name.split(' ')[0], // short name
        fullName: name,
        Active: Math.round((sumActive / count) * 10) / 10,
        Wait: Math.round((sumWait / count) * 10) / 10,
        Approval: Math.round((sumApprove / count) * 10) / 10,
      };
    });
  }, []);

  // 2. Department Cost vs Quality Matrix
  const departmentChartData = useMemo(() => {
    const depts = Array.from(new Set(staticProcessRecords.map(r => r.department)));
    return depts.map(d => {
      const recordsOfDept = staticProcessRecords.filter(r => r.department === d);
      let totalCost = 0;
      let totalErrorCount = 0;
      let totalVolume = 0;

      recordsOfDept.forEach(r => {
        totalCost += r.processCost;
        totalErrorCount += r.errorCount;
        totalVolume += r.taskVolume;
      });

      const avgErrorRate = totalVolume > 0 ? (totalErrorCount / totalVolume) * 100 : 0;

      return {
        department: d,
        TotalCost: Math.round(totalCost / 5), // Average per sequence run
        ErrorRate: Math.round(avgErrorRate * 10) / 10
      };
    });
  }, []);

  // 3. Current SLA Achieved Status distribution
  const statusPieData = useMemo(() => {
    const counts = { Completed: 0, Delayed: 0, PendingApproval: 0, Failed: 0 };
    filteredRecords.forEach(r => {
      if (r.processStatus === 'Completed') counts.Completed++;
      else if (r.processStatus === 'Delayed') counts.Delayed++;
      else if (r.processStatus === 'Pending Approval') counts.PendingApproval++;
      else counts.Failed++;
    });

    return [
      { name: 'Completed On-Time', value: counts.Completed, color: '#D1FF00' }, // Neon accent
      { name: 'Delayed', value: counts.Delayed, color: '#F59E0B' }, // Amber warning
      { name: 'Blocked / Pending', value: counts.PendingApproval, color: '#555555' }, // Charcoal/Zinc
      { name: 'Critical Failures', value: counts.Failed, color: '#FF3B30' } // Red alert
    ].filter(item => item.value > 0);
  }, [filteredRecords]);

  // Handle Sort
  const handleSort = (field: keyof ProcessRecord) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Sorted and Paginated Records
  const sortedRecords = useMemo(() => {
    const sorted = [...filteredRecords];
    sorted.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];

      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDirection === 'asc' ? valA - valB : valB - valA;
      }
      return sortDirection === 'asc' 
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
    return sorted;
  }, [filteredRecords, sortField, sortDirection]);

  const paginatedRecords = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return sortedRecords.slice(startIdx, startIdx + itemsPerPage);
  }, [sortedRecords, currentPage]);

  const totalPages = Math.ceil(sortedRecords.length / itemsPerPage) || 1;

  // CSV Downloader
  const downloadDataset = () => {
    const csvContent = convertToCSV(staticProcessRecords);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'business_process_mapping_data_100_records.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* 1. Header and Search controls */}
      <div className="bg-[#0F0F0F] brutalist-border p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-widest text-[#D1FF00] flex items-center gap-2">
              <BarChart4 className="w-5 h-5 text-[#D1FF00]" id="dashboard_chart_icon" />
              Executive Process Intelligence Core
            </h2>
            <p className="text-xs text-zinc-400 mt-1 font-mono">
              Analyze operational efficiencies, error logs, and wait delays across exactly 100 process instances.
            </p>
          </div>
          <button 
            onClick={downloadDataset}
            className="inline-flex items-center gap-2 bg-[#D1FF00] hover:bg-[#bce600] text-black text-xs font-mono font-bold uppercase tracking-wider px-4 py-2 transition-all cursor-pointer self-start md:self-auto rounded-none"
            id="download_csv_btn"
          >
            <Download className="w-4 h-4" />
            Export Dataset (100 CSV)
          </button>
        </div>

        {/* Filters Slicers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#333333]">
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5 flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#D1FF00]" /> Process Stream
            </label>
            <select 
              value={selectedProcess}
              onChange={(e) => { setSelectedProcess(e.target.value); setCurrentPage(1); }}
              className="w-full bg-[#0A0A0A] border border-[#333333] p-2 text-xs text-zinc-200 outline-none focus:border-[#D1FF00] transition-all cursor-pointer font-mono"
              id="filter_process"
            >
              {processesList.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5 flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#D1FF00]" /> Department
            </label>
            <select 
              value={selectedDepartment}
              onChange={(e) => { setSelectedDepartment(e.target.value); setCurrentPage(1); }}
              className="w-full bg-[#0A0A0A] border border-[#333333] p-2 text-xs text-zinc-200 outline-none focus:border-[#D1FF00] transition-all cursor-pointer font-mono"
              id="filter_department"
            >
              {departmentsList.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5 flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#D1FF00]" /> Operational Status
            </label>
            <select 
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="w-full bg-[#0A0A0A] border border-[#333333] p-2 text-xs text-zinc-200 outline-none focus:border-[#D1FF00] transition-all cursor-pointer font-mono"
              id="filter_status"
            >
              {statusesList.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5 flex items-center gap-1">
              <Search className="w-3 h-3 text-[#D1FF00]" /> Search Records
            </label>
            <div className="relative">
              <input 
                type="text"
                placeholder="ID, Resource, Owner..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full bg-[#0A0A0A] border border-[#333333] p-2 pl-9 pr-3 text-xs text-zinc-200 outline-none focus:border-[#D1FF00] transition-all font-mono"
                id="search_input"
              />
              <Search className="absolute left-3 top-2.5 text-zinc-500 w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Primary KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* KPI 1 */}
        <div className="bg-[#0E0E0E] brutalist-border p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-[10px] uppercase font-mono tracking-wider">Cycle Time (Avg)</span>
            <span className="text-[#D1FF00]"><Clock className="w-4 h-4" /></span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-black font-mono tracking-tight text-white" id="kpi_cycle_time">
              {kpis.avgTotalCycleTime}h
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 font-mono">
              Work: {kpis.avgDuration}h | Wait: {kpis.avgWaiting}h
            </p>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-[#0E0E0E] brutalist-border p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-[10px] uppercase font-mono tracking-wider">SLA Achieved %</span>
            <span className="text-[#D1FF00]"><CheckCircle2 className="w-4 h-4" /></span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-black font-mono tracking-tight text-[#D1FF00]" id="kpi_sla_achieved">
              {kpis.slaRate}%
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 font-mono">
              Baseline target vs actual total duration
            </p>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-[#0E0E0E] brutalist-border p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-[10px] uppercase font-mono tracking-wider">Transaction Cost</span>
            <span className="text-[#D1FF00]"><DollarSign className="w-4 h-4" /></span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-black font-mono tracking-tight text-white" id="kpi_cost">
              ${Math.round(kpis.totalCost / (filteredRecords.length || 1))}
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 font-mono">
              Sum Stream: ${kpis.totalCost.toLocaleString()}
            </p>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-[#0E0E0E] brutalist-border p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-[10px] uppercase font-mono tracking-wider">Process Error Rate</span>
            <span className="text-rose-500"><AlertTriangle className="w-4 h-4" /></span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-black font-mono tracking-tight text-rose-500" id="kpi_error_rate">
              {kpis.avgErrorRate}%
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 font-mono">
              Required rework/corrective action
            </p>
          </div>
        </div>

        {/* KPI 5 */}
        <div className="bg-[#0E0E0E] brutalist-border p-5 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-[10px] uppercase font-mono tracking-wider">Employee Productivity</span>
            <span className="text-[#D1FF00]"><Award className="w-4 h-4" /></span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-black font-mono tracking-tight text-white" id="kpi_productivity">
              {kpis.productivity}%
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1 font-mono">
              Successful completions / volume
            </p>
          </div>
        </div>
      </div>

      {/* 3. Recharts Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Bottleneck Stacked Bar Chart */}
        <div className="bg-[#0E0E0E] brutalist-border p-5 col-span-2">
          <div className="flex items-center justify-between pb-4 border-b border-[#222222]">
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider text-white">Bottleneck Distribution Analysis</h3>
              <p className="text-[10px] text-zinc-500 mt-0.5 font-mono">Average hours spent on active work vs. waiting queues and approval blocks</p>
            </div>
            <div className="flex gap-2 text-[9px] text-zinc-400 font-mono bg-[#0A0A0A] brutalist-border px-2.5 py-1">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#555555] inline-block"></span> Work</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#9D9D9D] inline-block"></span> Wait</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#D1FF00] inline-block"></span> Approval</span>
            </div>
          </div>
          <div className="h-[280px] mt-4 font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bottleneckChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222222" />
                <XAxis dataKey="name" stroke="#666666" fontSize={10} tickLine={false} />
                <YAxis stroke="#666666" fontSize={10} tickLine={false} label={{ value: 'Hours', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666666', fontSize: 10 } }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0A0A', border: '1px solid #333333', color: '#fff', fontSize: '11px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="Active" name="Work Time (h)" stackId="a" fill="#555555" />
                <Bar dataKey="Wait" name="Waiting Time (h)" stackId="a" fill="#9D9D9D" />
                <Bar dataKey="Approval" name="Approval Delay (h)" stackId="a" fill="#D1FF00" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: SLA Status Representation (Pie Chart) */}
        <div className="bg-[#0E0E0E] brutalist-border p-5">
          <div className="pb-4 border-b border-[#222222]">
            <h3 className="text-xs uppercase font-mono tracking-wider text-white">SLA Lifecycle Breakdown</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5 font-mono">Status proportions for selected filter metrics</p>
          </div>
          <div className="h-[200px] mt-4 relative flex items-center justify-center">
            {statusPieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0A0A0A', border: '1px solid #333333', color: '#fff', fontSize: '11px' }}
                  />
                  <Pie
                    data={statusPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-zinc-500 text-xs text-center py-10 font-mono">No records found matching filters</div>
            )}
            
            {/* Center Summary in donut */}
            {statusPieData.length > 0 && (
              <div className="absolute text-center">
                <span className="block text-xl font-bold font-mono text-white">{filteredRecords.length}</span>
                <span className="block text-[8px] text-zinc-500 uppercase tracking-wider font-mono">Runs Mapped</span>
              </div>
            )}
          </div>

          <div className="space-y-1.5 mt-2 font-mono">
            {statusPieData.map((s, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs font-medium">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: s.color }}></span>
                  <span className="text-zinc-400 text-[10px]">{s.name}</span>
                </div>
                <span className="text-[10px] text-white bg-[#0A0A0A] px-1.5 py-0.5 brutalist-border">{s.value} logs</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 4. Live Before-vs-After Optimization Simulator Section */}
      <div className="bg-[#0F0F0F] brutalist-border p-6 text-zinc-100" id="roi_simulator_block">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-zinc-900 border border-zinc-800 text-[#D1FF00]">
            <Sliders className="w-5 h-5 neon-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
              Six Sigma / RPA Workflow Re-Engineering Simulator
              <span className="bg-[#D1FF00]/10 text-[#D1FF00] text-[9px] font-bold px-2 py-0.5 border border-[#D1FF00]/20 uppercase tracking-widest font-mono">Interactive ROI Tool</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-1 font-mono">
              Adjust BPR (Business Process Re-engineering) levers below to simulate moving from the unoptimized "As-Is" state to the recommended "To-Be" streamlined workflow.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 pt-6 border-t border-[#333333]">
          
          {/* Sliders Area (Left 5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2 font-mono">
                <span className="text-zinc-200">
                  1. Process Automation Level (RPA, OCR, APIs)
                </span>
                <span className="text-[#D1FF00] text-sm font-bold">{automationLevel}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={automationLevel}
                onChange={(e) => setAutomationLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 appearance-none cursor-pointer accent-[#D1FF00] focus:outline-none"
              />
              <span className="block text-[10px] text-zinc-500 mt-1 font-mono">Slashes active working cycles, task labor costs, and operational error frequencies.</span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-2 font-mono">
                <span className="text-zinc-200">
                  2. Approval Delegation Matrix (authority scaling)
                </span>
                <span className="text-[#D1FF00] text-sm font-bold">{delegationLevel}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={delegationLevel}
                onChange={(e) => setDelegationLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 appearance-none cursor-pointer accent-[#D1FF00] focus:outline-none"
              />
              <span className="block text-[10px] text-zinc-500 mt-1 font-mono">Reduces manager sign-off waits, queue holds, and manual validation lag.</span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-2 font-mono">
                <span className="text-zinc-200">
                  3. Workforce Continuous Improvement Training
                </span>
                <span className="text-[#D1FF00] text-sm font-bold">{trainingLevel}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={trainingLevel}
                onChange={(e) => setTrainingLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 appearance-none cursor-pointer accent-[#D1FF00] focus:outline-none"
              />
              <span className="block text-[10px] text-zinc-500 mt-1 font-mono">Reduces downstream mistakes, improves first-pass completion quality, and increases productivity.</span>
            </div>
          </div>

          {/* ROI Simulator Output Area (Right 7 columns) */}
          <div className="lg:col-span-7 bg-[#0A0A0A] brutalist-border p-5 grid grid-cols-2 lg:grid-cols-3 gap-4">
            
            <div className="bg-[#0E0E0E] brutalist-border p-4">
              <span className="block text-[10px] uppercase font-bold text-zinc-500 tracking-wider font-mono">Average Cycle Time</span>
              <div className="flex items-baseline gap-2 mt-2 font-mono">
                <span className="text-xs font-bold line-through text-zinc-600">{simulatedKpis.cycleTimeBefore}h</span>
                <span className="text-lg font-black text-[#D1FF00]" id="sim_cycle_after">{simulatedKpis.cycleTimeAfter}h</span>
              </div>
              <span className="block text-[9px] text-[#D1FF00] mt-1 font-mono">
                ↓ {Math.round(((simulatedKpis.cycleTimeBefore - simulatedKpis.cycleTimeAfter) / simulatedKpis.cycleTimeBefore) * 100 || 0)}% Faster
              </span>
            </div>

            <div className="bg-[#0E0E0E] brutalist-border p-4">
              <span className="block text-[10px] uppercase font-bold text-zinc-500 tracking-wider font-mono">SLA Target Met</span>
              <div className="flex items-baseline gap-2 mt-2 font-mono">
                <span className="text-xs font-bold line-through text-zinc-600">{simulatedKpis.slaBefore}%</span>
                <span className="text-lg font-black text-emerald-400" id="sim_sla_after">{simulatedKpis.slaAfter}%</span>
              </div>
              <span className="block text-[9px] text-emerald-400 mt-1 font-mono">
                + {simulatedKpis.slaAfter - simulatedKpis.slaBefore}% Compliance
              </span>
            </div>

            <div className="bg-[#0E0E0E] brutalist-border p-4 col-span-2 lg:col-span-1">
              <span className="block text-[10px] uppercase font-bold text-zinc-500 tracking-wider font-mono">Total Run Errors</span>
              <div className="flex items-baseline gap-2 mt-2 font-mono">
                <span className="text-xs font-bold line-through text-zinc-600">{simulatedKpis.errorsBefore}</span>
                <span className="text-lg font-black text-rose-500" id="sim_errors_after">{simulatedKpis.errorsAfter}</span>
              </div>
              <span className="block text-[9px] text-[#D1FF00] mt-1 font-mono">
                ↓ {Math.round(((simulatedKpis.errorsBefore - simulatedKpis.errorsAfter) / (simulatedKpis.errorsBefore || 1)) * 100 || 0)}% Less rework
              </span>
            </div>

            <div className="col-span-2 lg:col-span-3 bg-[#0F0F0F] brutalist-border p-4 mt-1 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="font-mono">
                <span className="block text-[10px] uppercase font-bold text-[#D1FF00] tracking-wider">Projected Business Impact Value</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xl font-black text-white" id="sim_savings_val">${simulatedKpis.monthlySavings.toLocaleString()}</span>
                  <span className="text-[11px] text-zinc-500 font-medium font-mono">Monthly Savings</span>
                </div>
                <p className="text-[9px] text-zinc-500 mt-0.5">Estimated on 100 recurring runs per week, scaling baseline transaction costs.</p>
              </div>
              
              <div className="bg-zinc-900 brutalist-border px-4 py-2.5 text-center whitespace-nowrap self-stretch sm:self-auto flex flex-col justify-center">
                <span className="block text-[8px] uppercase font-bold text-zinc-400 font-mono">Projected Tool ROI</span>
                <span className="text-base font-black text-[#D1FF00] mt-0.5 font-mono" id="sim_roi_val">
                  {simulatedKpis.estimatedRoi > 0 ? `+${simulatedKpis.estimatedRoi}%` : '0%'}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 5. Master Process Logs Grid (Raw Data Viewer) */}
      <div className="bg-[#0E0E0E] brutalist-border text-zinc-200">
        <div className="px-5 py-4 border-b border-[#222222] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#0F0F0F] font-mono">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D1FF00]">Process Records Logs ({sortedRecords.length} filtered)</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Click column headers to sort. Total population of 100 records generated.</p>
          </div>
          <div className="text-[10px] text-zinc-400 bg-[#0A0A0A] brutalist-border px-2.5 py-1">
            Logs: <strong>{Math.min(filteredRecords.length, (currentPage - 1) * itemsPerPage + 1)}-{Math.min(filteredRecords.length, currentPage * itemsPerPage)}</strong> of <strong>{filteredRecords.length}</strong>
          </div>
        </div>

        {/* Dense Responsive Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0F0F0F] text-zinc-400 border-b border-[#333333] font-mono uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4 cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('processId')}>
                  Process ID {sortField === 'processId' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-4 cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('processName')}>
                  Process Name {sortField === 'processName' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-4 cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('department')}>
                  Department {sortField === 'department' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-4 cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('activityName')}>
                  Activity / Resource {sortField === 'activityName' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-3 text-center cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('activityDuration')}>
                  Active {sortField === 'activityDuration' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-3 text-center cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('waitingTime')}>
                  Wait {sortField === 'waitingTime' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-3 text-center cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('approvalTime')}>
                  Approve {sortField === 'approvalTime' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-3 text-right cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('processCost')}>
                  Cost ($) {sortField === 'processCost' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-4 text-center cursor-pointer hover:bg-zinc-900 border-r border-[#222222]" onClick={() => handleSort('processStatus')}>
                  Status {sortField === 'processStatus' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="py-3 px-4 border-r border-[#222222]">Improvement Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#222222]">
              {paginatedRecords.length > 0 ? (
                paginatedRecords.map((r, idx) => {
                  let statusBadgeColor = 'bg-[#D1FF00]/15 text-[#D1FF00] border-[#D1FF00]/40';
                  if (r.processStatus === 'Delayed') statusBadgeColor = 'bg-amber-500/10 text-amber-400 border-amber-500/30';
                  else if (r.processStatus === 'Pending Approval') statusBadgeColor = 'bg-zinc-800 text-zinc-300 border-zinc-700';
                  else if (r.processStatus === 'Failed') statusBadgeColor = 'bg-rose-500/10 text-rose-400 border-rose-500/30';

                  return (
                    <tr key={idx} className="hover:bg-zinc-900/40 transition-colors">
                      <td className="py-2.5 px-4 font-mono font-bold text-white text-[11px]">{r.processId}</td>
                      <td className="py-2.5 px-4 font-medium text-zinc-300 text-[11px]">{r.processName}</td>
                      <td className="py-2.5 px-4">
                        <span className="bg-[#0A0A0A] text-zinc-400 px-2 py-0.5 brutalist-border text-[10px]">
                          {r.department}
                        </span>
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="font-semibold text-zinc-200">{r.activityName}</div>
                        <div className="text-[10px] text-zinc-500">{r.resourceAssigned}</div>
                      </td>
                      <td className="py-2.5 px-3 text-center text-zinc-300 font-mono">{r.activityDuration}h</td>
                      <td className={`py-2.5 px-3 text-center font-mono ${r.waitingTime > 24 ? 'text-[#D1FF00] font-bold' : 'text-zinc-400'}`}>{r.waitingTime}h</td>
                      <td className={`py-2.5 px-3 text-center font-mono ${r.approvalTime > 8 ? 'text-[#D1FF00] font-bold' : 'text-zinc-400'}`}>{r.approvalTime}h</td>
                      <td className="py-2.5 px-4 text-right font-bold font-mono text-white">${r.processCost}</td>
                      <td className="py-2.5 px-4 text-center">
                        <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${statusBadgeColor}`}>
                          {r.processStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-[10px] text-zinc-400 italic max-w-xs truncate" title={r.improvementOpportunity}>
                        {r.improvementOpportunity}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={10} className="py-10 text-center text-zinc-500 italic font-mono">No records match the active criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Controller */}
        {totalPages > 1 && (
          <div className="px-5 py-4 bg-[#0F0F0F] border-t border-[#222222] flex items-center justify-between font-mono">
            <span className="text-[10px] text-zinc-400">
              Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 bg-[#0A0A0A] brutalist-border text-zinc-300 text-[10px] uppercase tracking-wider px-3 py-1.5 hover:text-[#D1FF00] hover:bg-[#151515] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Previous
              </button>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 bg-[#0A0A0A] brutalist-border text-zinc-300 text-[10px] uppercase tracking-wider px-3 py-1.5 hover:text-[#D1FF00] hover:bg-[#151515] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
