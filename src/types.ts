export type NavTab = 
  | 'dashboard'
  | 'transactions'
  | 'transaction-detail'
  | 'customers'
  | 'analytics'
  | 'ai-performance'
  | 'alerts'
  | 'reports'
  | 'settings';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type TransactionStatus = 'GENUINE' | 'FRAUD' | 'SUSPICIOUS' | 'UNDER_REVIEW' | 'BLOCKED';

export interface Transaction {
  id: string;
  customerName: string;
  customerId: string;
  amount: number;
  dateTime: string;
  location: string;
  method: string;
  riskScore: number;
  status: TransactionStatus;
  merchant?: string;
  type?: string;
  ipAddress?: string;
  device?: string;
  browser?: string;
  vpnDetected?: boolean;
  notes?: string;
  recentActivity?: {
    merchant: string;
    type: string;
    amount: number;
    timestamp: string;
    failed?: boolean;
    reason?: string;
    active?: boolean;
  }[];
}

export interface CustomerProfile {
  id: string;
  name: string;
  initials: string;
  txCount: number;
  totalVolume30d: number;
  fraudHistory: number;
  riskScore: number;
  riskCategory: 'Low Risk' | 'Medium Risk' | 'High Risk';
  flagReason?: string;
  email: string;
  phone: string;
  accountAge: string;
  accountType?: string;
  balance?: number;
}

export interface AlertItem {
  id: string;
  alertCode: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  customerName: string;
  customerId: string;
  timeLabel: string;
  fullTimestamp: string;
  riskScore: number;
  ruleSet: string;
  accountType: string;
  accountBalance: string;
  tenure: string;
  triggerDescription: string;
  events: {
    timestamp: string;
    eventType: string;
    ipAddress: string;
    location: string;
    highlightRed?: boolean;
  }[];
  riskFactors: {
    label: string;
    iconType: 'plus' | 'info';
  }[];
  status: 'active' | 'dismissed' | 'review' | 'investigated';
}

export interface ModelMetrics {
  name: string;
  auc: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  rocPoints: [number, number][]; // [FPR, TPR]
}

export interface ClusterAnomaly {
  id: string;
  vector: string;
  confidence: number;
  status: 'CRITICAL' | 'REVIEW' | 'CLEARED';
}
