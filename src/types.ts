export interface ProcessRecord {
  processId: string;
  processName: string;
  department: string;
  processOwner: string;
  activityName: string;
  activityStartTime: string;
  activityEndTime: string;
  activityDuration: number; // in hours
  resourceAssigned: string;
  taskVolume: number;
  tasksCompleted: number;
  errorCount: number;
  reworkCount: number;
  waitingTime: number; // in hours
  approvalTime: number; // in hours
  processCost: number; // in USD
  slaTarget: number; // in hours
  slaAchieved: boolean;
  customerComplaintCount: number;
  processStatus: 'Completed' | 'Delayed' | 'Pending Approval' | 'In Progress' | 'Failed';
  improvementOpportunity: string;
}

export interface MetricCard {
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
  trend?: {
    value: string;
    positive: boolean;
  };
}

export interface SIPOCElement {
  suppliers: string[];
  inputs: string[];
  process: string[];
  outputs: string[];
  customers: string[];
}

export interface InterviewQA {
  id: number;
  question: string;
  answer: string;
  category: 'Overview' | 'Metrics' | 'Techniques' | 'Application';
}

export interface OptimizationSimulation {
  automationLevel: number; // 0 to 100 %
  delegationLevel: number; // 0 to 100 %
  trainingLevel: number; // 0 to 100 %
}
