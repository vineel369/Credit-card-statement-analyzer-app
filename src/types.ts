export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  transactionType: 'debit' | 'credit';
  pointsAccrued?: number;
  cardName?: string;
}

export interface StatementSummary {
  cardName: string;
  cardHolder: string;
  statementPeriod: string;
  creditLimit: number;
  totalSpent: number;
  payments: number;
  newBalance: number;
  pointsBalance: number;
  cashbackEarned: number;
  rewardsType: 'points' | 'cashback' | 'miles';
  currencySymbol?: string;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface ForecastPoint {
  month: string;
  actualAmount?: number;
  predictedAmount: number;
  rangeLow: number;
  rangeHigh: number;
}

export interface SpendingAnomaly {
  id: string;
  date: string;
  description: string;
  amount: number;
  reason: string;
  severity: 'high' | 'medium' | 'low';
}

export interface SubscriptionLeak {
  id: string;
  service: string;
  amount: number;
  frequency: string;
  isPotentialUnused: boolean;
  reason: string;
}

export interface CardOptimizationTip {
  id: string;
  title: string;
  category: string;
  description: string;
  actionableStep: string;
  projectedSavings: string;
  severity: 'high' | 'medium' | 'low';
}

export interface AnalyticalDashboardData {
  summary: StatementSummary;
  transactions: Transaction[];
  categories: CategoryBreakdown[];
  forecast: ForecastPoint[];
  anomalies: SpendingAnomaly[];
  subscriptions: SubscriptionLeak[];
  optimization: CardOptimizationTip[];
}

export interface VaultDocument {
  id: string;
  cardName: string;
  bankName: string;
  bankLogoType: 'sbi' | 'nexus' | 'solar' | 'specter' | 'chase' | 'amex' | 'generic';
  cardHolder: string;
  statementPeriod: string;
  monthYear: string;
  totalSpent: number;
  currencySymbol: string;
  selected: boolean;
  data: AnalyticalDashboardData;
  privacyAudit?: {
    timestamp: string;
    sanitizedContent: string;
    redactedCardNumbers: boolean;
    redactedTaxIDs: boolean;
    redactedNames: boolean;
    redactedAddresses: boolean;
  };
}

