import { ProcessRecord } from '../types';

// Let's create an elegant procedural generator with deterministic metrics to ensure high quality and realism across exactly 100 records.
const PROCESS_TEMPLATES = [
  {
    processName: "Order-to-Cash (O2C)",
    department: "Operations",
    processOwner: "Sarah Jenkins (COO)",
    activities: [
      { name: "Receive & Validate Order", resource: "Customer Success Rep", baseDuration: 1.5, baseCost: 45, baseWait: 0.5, baseApprove: 0, sla: 2, errorProb: 0.08 },
      { name: "Verify Customer Credit", resource: "Credit risk Analyst", baseDuration: 4.5, baseCost: 120, baseWait: 12.0, baseApprove: 3.5, sla: 8, errorProb: 0.05 },
      { name: "Inventory Allocation", resource: "Warehouse Supervisor", baseDuration: 2.0, baseCost: 60, baseWait: 1.0, baseApprove: 0, sla: 4, errorProb: 0.03 },
      { name: "Customs & Pack Items", resource: "Warehouse Associate", baseDuration: 3.0, baseCost: 50, baseWait: 2.0, baseApprove: 0, sla: 6, errorProb: 0.12 },
      { name: "Courier Dispatch Coordinate", resource: "Logistics Specialist", baseDuration: 2.5, baseCost: 75, baseWait: 4.0, baseApprove: 1.0, sla: 4, errorProb: 0.04 },
      { name: "Invoice Generation", resource: "Billing Coordinator", baseDuration: 1.0, baseCost: 30, baseWait: 8.0, baseApprove: 0, sla: 2, errorProb: 0.15 },
      { name: "Payment Reconciliation", resource: "Accounts Receivable Clerk", baseDuration: 1.5, baseCost: 40, baseWait: 2.0, baseApprove: 0.5, sla: 3, errorProb: 0.06 }
    ],
    improvement: "Automate verification via CRM-ERP integration and implement RPA for invoice generation, reducing approval loop bottle-necks."
  },
  {
    processName: "Procure-to-Pay (P2P)",
    department: "Procurement",
    processOwner: "Michael Chang (VP Procurement)",
    activities: [
      { name: "Purchase Requisition Intake", resource: "Operations Coordinator", baseDuration: 2.0, baseCost: 55, baseWait: 1.5, baseApprove: 0, sla: 4, errorProb: 0.10 },
      { name: "Vendor Selection & Bidding", resource: "Strategic Sourcing Specialist", baseDuration: 14.0, baseCost: 450, baseWait: 48.0, baseApprove: 12.0, sla: 48, errorProb: 0.04 },
      { name: "Purchase Order Approval", resource: "Procurement Director", baseDuration: 1.5, baseCost: 90, baseWait: 24.0, baseApprove: 16.0, sla: 12, errorProb: 0.02 },
      { name: "Goods Receipt Check", resource: "Receiving Coordinator", baseDuration: 3.5, baseCost: 80, baseWait: 3.0, baseApprove: 0, sla: 8, errorProb: 0.14 },
      { name: "Invoice Matching (3-Way)", resource: "Accounts Payable Specialist", baseDuration: 5.0, baseCost: 150, baseWait: 72.0, baseApprove: 8.0, sla: 24, errorProb: 0.18 },
      { name: "Supplier Payment Release", resource: "Treasury Manager", baseDuration: 1.0, baseCost: 60, baseWait: 12.0, baseApprove: 4.0, sla: 8, errorProb: 0.03 }
    ],
    improvement: "Implement 3-way automated matching and introduce digital approval delegation to eliminate AP queues."
  },
  {
    processName: "Hire-to-Retire (H2R Onboard)",
    department: "Human Resources",
    processOwner: "Elena Rostova (HR Director)",
    activities: [
      { name: "Job Offer Screen & Sign-off", resource: "Talent Acquisition Lead", baseDuration: 2.5, baseCost: 110, baseWait: 16.0, baseApprove: 8.0, sla: 24, errorProb: 0.05 },
      { name: "Background Verification Checklist", resource: "HR Generalist", baseDuration: 8.0, baseCost: 200, baseWait: 120.0, baseApprove: 0, sla: 72, errorProb: 0.11 },
      { name: "Equipment & Hardware Config", resource: "IT Systems Engineer", baseDuration: 6.0, baseCost: 180, baseWait: 96.0, baseApprove: 12.0, sla: 48, errorProb: 0.15 },
      { name: "Access & Software Provisioning", resource: "Security Administrator", baseDuration: 4.0, baseCost: 120, baseWait: 48.0, baseApprove: 6.0, sla: 24, errorProb: 0.08 },
      { name: "First-Day Induction Track", resource: "HR Onboarding Partner", baseDuration: 8.0, baseCost: 250, baseWait: 0, baseApprove: 0, sla: 8, errorProb: 0.02 }
    ],
    improvement: "Consolidate IT provisioning using an automated access matrix linked with HRIS (Workday), avoiding multi-day ticket queues."
  },
  {
    processName: "Issue-to-Resolution (CS)",
    department: "Customer Success",
    processOwner: "David Kim (Head of Support)",
    activities: [
      { name: "Ticket Triage & Level 1 Assessment", resource: "L1 Support Agent", baseDuration: 0.5, baseCost: 15, baseWait: 2.0, baseApprove: 0, sla: 1, errorProb: 0.07 },
      { name: "Detailed Technical Debugging", resource: "L2 Senior Support Engineer", baseDuration: 6.0, baseCost: 220, baseWait: 18.0, baseApprove: 0, sla: 12, errorProb: 0.12 },
      { name: "Engineering Escalation", resource: "DevOps Engineer", baseDuration: 8.0, baseCost: 400, baseWait: 36.0, baseApprove: 4.0, sla: 24, errorProb: 0.06 },
      { name: "Customer Solution Review & QA", resource: "QA Analyst", baseDuration: 1.5, baseCost: 45, baseWait: 4.0, baseApprove: 2.0, sla: 4, errorProb: 0.05 },
      { name: "Response Despatch & Close", resource: "L1 Support Agent", baseDuration: 0.5, baseCost: 15, baseWait: 1.0, baseApprove: 0, sla: 1, errorProb: 0.02 }
    ],
    improvement: "Set up auto-triage using LLM classifier and optimize tier escalation pathways to bypass manual handoffs."
  },
  {
    processName: "Invoice Processing & Finance",
    department: "Finance",
    processOwner: "Monica Geller (CFO office)",
    activities: [
      { name: "Manual Invoice Capture", resource: "Data Entry Specialist", baseDuration: 1.2, baseCost: 35, baseWait: 4.0, baseApprove: 0, sla: 2, errorProb: 0.22 },
      { name: "Tax Compliance Validation", resource: "Tax Associate", baseDuration: 2.5, baseCost: 95, baseWait: 16.0, baseApprove: 2.0, sla: 12, errorProb: 0.08 },
      { name: "Cost-Center Approval Validation", resource: "Finance Direct Supervisor", baseDuration: 2.0, baseCost: 110, baseWait: 48.0, baseApprove: 36.0, sla: 24, errorProb: 0.05 },
      { name: "ERP System Journal Sync", resource: "Accounts Specialist", baseDuration: 1.0, baseCost: 40, baseWait: 12.0, baseApprove: 0, sla: 4, errorProb: 0.04 }
    ],
    improvement: "Migrate to OCR-based electronic invoicing and auto-routing workflows based on cost-center thresholds."
  }
];

export function generateProcessRecords(): ProcessRecord[] {
  const records: ProcessRecord[] = [];
  let recordCounter = 1;

  // Let's loop deterministically to generate exactly 100 high-fidelity process run instances
  // We will distribute them across 4 different batch runs (weeks) to create an authentic dataset
  for (let batchRun = 1; batchRun <= 5; batchRun++) {
    PROCESS_TEMPLATES.forEach((tpl) => {
      tpl.activities.forEach((act, actIdx) => {
        // Introduce small variability based on batchRun and activity index
        const multiplier = 0.85 + ((batchRun * 3 + actIdx * 7) % 50) / 100; // variance between 0.85 and 1.35
        
        const activityDuration = Math.round((act.baseDuration * multiplier) * 10) / 10;
        const waitingTime = Math.round((act.baseWait * multiplier) * 10) / 10;
        const approvalTime = Math.round((act.baseApprove * multiplier) * 10) / 10;
        const processCost = Math.round(act.baseCost * multiplier);
        const taskVolume = Math.round(120 + (multiplier * 40));
        
        // Error calculation
        const errorRate = act.errorProb * (1.2 - (batchRun * 0.05)); // error rates slowly drop in later runs.
        const errorCount = Math.round(taskVolume * errorRate);
        const reworkCount = Math.round(errorCount * (0.6 + (actIdx % 3) * 0.15)); // portion of errors that need rework
        const tasksCompleted = taskVolume - (errorCount - reworkCount); // Completed tasks after initial rework loop

        const totalActiveAndWaiting = activityDuration + waitingTime + approvalTime;
        const slaAchieved = totalActiveAndWaiting <= act.sla;
        
        // Complaints count correlates with waiting times & error rates
        const customerComplaintCount = Math.max(0, Math.round((errorCount * 0.2) + (waitingTime > act.sla ? 2 : 0)));

        const states: Array<ProcessRecord['processStatus']> = ['Completed', 'Delayed', 'Pending Approval', 'In Progress', 'Failed'];
        let status: ProcessRecord['processStatus'] = 'Completed';
        if (waitingTime > act.sla * 1.5) {
          status = 'Delayed';
        } else if (approvalTime > act.sla * 0.5) {
          status = 'Pending Approval';
        } else if (errorCount > taskVolume * 0.15) {
          status = 'Failed'; // excessively heavy failures
        }

        const idSuffix = String(recordCounter).padStart(3, '0');
        const processPrefix = tpl.processName.split('(')[1]?.replace(')', '') || 'VAR';
        const processId = `PRC-${processPrefix}-${idSuffix}`;

        // Define Start / End times relative to baseline
        const startHour = (9 + (actIdx * 3)) % 24;
        const startMin = (actIdx * 15) % 60;
        const endHour = Math.floor(startHour + activityDuration) % 24;
        const endMin = Math.floor(startMin + (activityDuration % 1 * 60)) % 60;

        const startTimeStr = `${String(startHour).padStart(2, '0')}:${String(startMin).padStart(2, '0')}`;
        const endTimeStr = `${String(endHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')}`;

        records.push({
          processId,
          processName: tpl.processName,
          department: tpl.department,
          processOwner: tpl.processOwner,
          activityName: act.name,
          activityStartTime: startTimeStr,
          activityEndTime: endTimeStr,
          activityDuration,
          resourceAssigned: act.resource,
          taskVolume,
          tasksCompleted,
          errorCount,
          reworkCount,
          waitingTime,
          approvalTime,
          processCost,
          slaTarget: act.sla,
          slaAchieved,
          customerComplaintCount,
          processStatus: status,
          improvementOpportunity: tpl.improvement
        });

        recordCounter++;
      });
    });
  }

  // Slice to exactly 100 records if overflowed, or padd to ensure exactly 100
  return records.slice(0, 100);
}

export const staticProcessRecords = generateProcessRecords();

export function convertToCSV(records: ProcessRecord[]): string {
  const headers = [
    "Process ID", "Process Name", "Department", "Process Owner", "Activity Name",
    "Activity Start Time", "Activity End Time", "Activity Duration (hrs)", "Resource Assigned",
    "Task Volume", "Tasks Completed", "Error Count", "Rework Count", "Waiting Time (hrs)",
    "Approval Time (hrs)", "Process Cost ($)", "SLA Target (hrs)", "SLA Achieved",
    "Customer Complaint Count", "Process Status", "Improvement Opportunity"
  ];

  const csvRows = [headers.join(",")];

  records.forEach(r => {
    const row = [
      `"${r.processId}"`,
      `"${r.processName}"`,
      `"${r.department}"`,
      `"${r.processOwner}"`,
      `"${r.activityName}"`,
      `"${r.activityStartTime}"`,
      `"${r.activityEndTime}"`,
      r.activityDuration,
      `"${r.resourceAssigned}"`,
      r.taskVolume,
      r.tasksCompleted,
      r.errorCount,
      r.reworkCount,
      r.waitingTime,
      r.approvalTime,
      r.processCost,
      r.slaTarget,
      r.slaAchieved ? "TRUE" : "FALSE",
      r.customerComplaintCount,
      `"${r.processStatus}"`,
      `"${r.improvementOpportunity}"`
    ];
    csvRows.push(row.join(","));
  });

  return csvRows.join("\n");
}
