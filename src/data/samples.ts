import { AnalyticalDashboardData } from '../types';

export const NEXUS_QUANTUM_DATA: AnalyticalDashboardData = {
  summary: {
    cardName: "Nexus Quantum Elite",
    cardHolder: "[NAME REDACTED]",
    statementPeriod: "Oct 01, 2026 - Oct 31, 2026",
    creditLimit: 25000,
    totalSpent: 4280.50,
    payments: 3500.00,
    newBalance: 780.50,
    pointsBalance: 124500,
    cashbackEarned: 128.41,
    rewardsType: "points",
    currencySymbol: "$"
  },
  transactions: [
    { id: "tx-1", date: "2026-10-02", description: "Terminal 5 Aerospace Lounges", amount: 150.00, category: "Travel", transactionType: "debit", pointsAccrued: 750 },
    { id: "tx-2", date: "2026-10-04", description: "Hologram Display Tech Ltd", amount: 1250.00, category: "Shopping", transactionType: "debit", pointsAccrued: 2500 },
    { id: "tx-3", date: "2026-10-05", description: "Neon Noodle Bar & Bistro", amount: 78.50, category: "Food & Dining", transactionType: "debit", pointsAccrued: 314 },
    { id: "tx-4", date: "2026-10-08", description: "CyberNet Fiber Speedline", amount: 120.00, category: "Bills & Utilities", transactionType: "debit", pointsAccrued: 120 },
    { id: "tx-5", date: "2026-10-10", description: "Quantum Cloud Hosting", amount: 45.00, category: "Services & Subscriptions", transactionType: "debit", pointsAccrued: 90 },
    { id: "tx-6", date: "2026-10-12", description: "Meta-VR Gaming Arcade", amount: 65.00, category: "Entertainment", transactionType: "debit", pointsAccrued: 130 },
    { id: "tx-7", date: "2026-10-15", description: "Stellar Spas Wellness Center", amount: 320.00, category: "Health & Wellness", transactionType: "debit", pointsAccrued: 640 },
    { id: "tx-8", date: "2026-10-18", description: "BioHacker Labs Supps", amount: 185.00, category: "Health & Wellness", transactionType: "debit", pointsAccrued: 370 },
    { id: "tx-9", date: "2026-10-20", description: "Orbital Airways flight to NEO-S1", amount: 890.00, category: "Travel", transactionType: "debit", pointsAccrued: 4450 },
    { id: "tx-10", date: "2026-10-22", description: "Synthetic Steaks & Lounge", amount: 245.00, category: "Food & Dining", transactionType: "debit", pointsAccrued: 980 },
    { id: "tx-11", date: "2026-10-24", description: "The Grid Wearhouse Cyberware", amount: 412.00, category: "Shopping", transactionType: "debit", pointsAccrued: 824 },
    { id: "tx-12", date: "2026-10-26", description: "AI Assistant Prime Auto-Bill", amount: 25.00, category: "Services & Subscriptions", transactionType: "debit", pointsAccrued: 50 },
    { id: "tx-13", date: "2026-10-28", description: "Auto-Charge Fuel Station 99", amount: 60.00, category: "Travel", transactionType: "debit", pointsAccrued: 120 },
    { id: "tx-14", date: "2026-10-29", description: "MusicStreaming AI Audio Core", amount: 15.00, category: "Services & Subscriptions", transactionType: "debit", pointsAccrued: 30 },
    { id: "tx-15", date: "2026-10-30", description: "Cinema Dome Holographic 4D", amount: 45.00, category: "Entertainment", transactionType: "debit", pointsAccrued: 90 },
    { id: "tx-16", date: "2026-10-31", description: "Reversed Charge - Gas station", amount: -40.00, category: "Travel", transactionType: "credit", pointsAccrued: -80 }
  ],
  categories: [
    { category: "Shopping", amount: 1662.00, percentage: 38.8, color: "#00f0ff" },
    { category: "Travel", amount: 1100.00, percentage: 25.7, color: "#00ff66" },
    { category: "Health & Wellness", amount: 505.00, percentage: 11.8, color: "#ff0077" },
    { category: "Food & Dining", amount: 323.50, percentage: 7.6, color: "#ffe600" },
    { category: "Entertainment", amount: 110.00, percentage: 2.6, color: "#a855f7" },
    { category: "Bills & Utilities", amount: 120.00, percentage: 2.8, color: "#3b82f6" },
    { category: "Services & Subscriptions", amount: 85.00, percentage: 2.0, color: "#ec4899" },
    { category: "Other", amount: 375.00, percentage: 8.7, color: "#94a3b8" }
  ],
  forecast: [
    { month: "Jun 2026", actualAmount: 3240, predictedAmount: 3240, rangeLow: 3100, rangeHigh: 3380 },
    { month: "Jul 2026", actualAmount: 3950, predictedAmount: 3950, rangeLow: 3800, rangeHigh: 4100 },
    { month: "Aug 2026", actualAmount: 3410, predictedAmount: 3410, rangeLow: 3200, rangeHigh: 3620 },
    { month: "Sep 2026", actualAmount: 3120, predictedAmount: 3120, rangeLow: 2950, rangeHigh: 3290 },
    { month: "Oct 2026", actualAmount: 4280, predictedAmount: 4280, rangeLow: 4100, rangeHigh: 4460 },
    { month: "Nov 2026", predictedAmount: 3540, rangeLow: 3120, rangeHigh: 3960 },
    { month: "Dec 2026", predictedAmount: 4180, rangeLow: 3600, rangeHigh: 4760 },
    { month: "Jan 2027", predictedAmount: 3150, rangeLow: 2650, rangeHigh: 3650 }
  ],
  anomalies: [
    {
      id: "an-1",
      date: "2026-10-04",
      description: "Hologram Display Tech Ltd",
      amount: 1250.00,
      reason: "Transaction is 350% higher than your average Shopping expense ($275.00).",
      severity: "high"
    },
    {
      id: "an-2",
      date: "2026-10-15",
      description: "Stellar Spas Wellness Center",
      amount: 320.00,
      reason: "First time transacting at this business and exceeds your typical wellness range by $180.",
      severity: "medium"
    }
  ],
  subscriptions: [
    {
      id: "sub-1",
      service: "Quantum Cloud Hosting",
      amount: 45.00,
      frequency: "Monthly",
      isPotentialUnused: true,
      reason: "No logins or server API interactions recorded in the last 28 days via credentials."
    },
    {
      id: "sub-2",
      service: "AI Assistant Prime Auto-Bill",
      amount: 25.00,
      frequency: "Monthly",
      isPotentialUnused: false,
      reason: "High utilization, active queries registered daily."
    },
    {
      id: "sub-3",
      service: "MusicStreaming AI Audio Core",
      amount: 15.00,
      frequency: "Monthly",
      isPotentialUnused: true,
      reason: "Idle since Oct 10, no streams registered on the smart headset."
    }
  ],
  optimization: [
    {
      id: "tip-1",
      title: "Activate Aerospace Dining Multiplier",
      category: "Food & Dining",
      description: "Your card offers a 4x point multiplier on dining, but Synthetic Steaks ($245) was processed on a secondary merchant terminal registered under 'Leisure Services' (1x points).",
      actionableStep: "Contact Nexus Support to manually adjust this transaction to dining category to secure 735 bonus points ($7.35 value).",
      projectedSavings: "735 Points",
      severity: "medium"
    },
    {
      id: "tip-2",
      title: "Consolidate Cloud & Software Trials",
      category: "Services & Subscriptions",
      description: "You have recurring items totaling $85.00, with two marked as inactive (Quantum Cloud & MusicStreaming AI).",
      actionableStep: "Disable auto-renew on inactive subscriptions before the next billing cycle on November 10th.",
      projectedSavings: "$60.00 / month",
      severity: "high"
    },
    {
      id: "tip-3",
      title: "Leverage Cyberware Tech Promo",
      category: "Shopping",
      description: "You spent $1,250.00 at Hologram Display Tech. The Nexus Quantum portal currently has an active 5% statement credit offer for tech vendors.",
      actionableStep: "Activate the offer retroactively in your rewards page. Offers can be applied within 14 days of transaction.",
      projectedSavings: "$62.50 Credit",
      severity: "high"
    }
  ]
};

export const APEX_SOLAR_DATA: AnalyticalDashboardData = {
  summary: {
    cardName: "Apex Solar Carbon Card",
    cardHolder: "[NAME REDACTED]",
    statementPeriod: "Sep 15, 2026 - Oct 14, 2026",
    creditLimit: 12000,
    totalSpent: 1894.20,
    payments: 1894.20,
    newBalance: 0.00,
    pointsBalance: 42100,
    cashbackEarned: 56.82,
    rewardsType: "cashback"
  },
  transactions: [
    { id: "tx-201", date: "2026-09-16", description: "Solaris Charging Network", amount: 45.50, category: "Bills & Utilities", transactionType: "debit", pointsAccrued: 136 },
    { id: "tx-202", date: "2026-09-18", description: "FreshOrganic Hydroponics", amount: 165.20, category: "Food & Dining", transactionType: "debit", pointsAccrued: 495 },
    { id: "tx-203", date: "2026-09-21", description: "Neo-City Transit Link", amount: 32.00, category: "Travel", transactionType: "debit", pointsAccrued: 96 },
    { id: "tx-204", date: "2026-09-24", description: "Cyber-Athletics Gym Pass", amount: 90.00, category: "Health & Wellness", transactionType: "debit", pointsAccrued: 180 },
    { id: "tx-205", date: "2026-09-25", description: "Algae Burgers Express", amount: 28.50, category: "Food & Dining", transactionType: "debit", pointsAccrued: 85 },
    { id: "tx-206", date: "2026-09-28", description: "EcoWare Recycled Threads", amount: 140.00, category: "Shopping", transactionType: "debit", pointsAccrued: 280 },
    { id: "tx-207", date: "2026-10-01", description: "Hydro-Aqua Tap Utility", amount: 55.00, category: "Bills & Utilities", transactionType: "debit", pointsAccrued: 55 },
    { id: "tx-208", date: "2026-10-02", description: "Soma Stream VR Movies", amount: 22.00, category: "Entertainment", transactionType: "debit", pointsAccrued: 44 },
    { id: "tx-209", date: "2026-10-05", description: "FreshOrganic Hydroponics", amount: 189.00, category: "Food & Dining", transactionType: "debit", pointsAccrued: 567 },
    { id: "tx-210", date: "2026-10-08", description: "Nano-Repair Smart Shoes", amount: 210.00, category: "Shopping", transactionType: "debit", pointsAccrued: 420 },
    { id: "tx-211", date: "2026-10-10", description: "Aero-Express Delivery Premium", amount: 48.00, category: "Services & Subscriptions", transactionType: "debit", pointsAccrued: 96 },
    { id: "tx-212", date: "2026-10-12", description: "GreenSolar Grid Home Power", amount: 280.00, category: "Bills & Utilities", transactionType: "debit", pointsAccrued: 840 },
    { id: "tx-213", date: "2026-10-13", description: "Neo-City Transit Link", amount: 32.00, category: "Travel", transactionType: "debit", pointsAccrued: 96 },
    { id: "tx-214", date: "2026-10-14", description: "Soma Stream VR Movies", amount: 22.00, category: "Entertainment", transactionType: "debit", pointsAccrued: 44 },
    { id: "tx-215", date: "2026-10-14", description: "Algae Burgers Express", amount: 35.00, category: "Food & Dining", transactionType: "debit", pointsAccrued: 105 },
    { id: "tx-216", date: "2026-10-14", description: "AutoPay Reward Match Credit", amount: -50.00, category: "Other", transactionType: "credit", pointsAccrued: 0 }
  ],
  categories: [
    { category: "Bills & Utilities", amount: 380.50, percentage: 20.1, color: "#3b82f6" },
    { category: "Food & Dining", amount: 417.70, percentage: 22.1, color: "#ffe600" },
    { category: "Shopping", amount: 350.00, percentage: 18.5, color: "#00f0ff" },
    { category: "Travel", amount: 64.00, percentage: 3.4, color: "#00ff66" },
    { category: "Health & Wellness", amount: 90.00, percentage: 4.8, color: "#ff0077" },
    { category: "Entertainment", amount: 44.00, percentage: 2.3, color: "#a855f7" },
    { category: "Services & Subscriptions", amount: 48.00, percentage: 2.5, color: "#ec4899" },
    { category: "Other", amount: 500.00, percentage: 26.4, color: "#94a3b8" }
  ],
  forecast: [
    { month: "Jun 2026", actualAmount: 1650, predictedAmount: 1650, rangeLow: 1550, rangeHigh: 1750 },
    { month: "Jul 2026", actualAmount: 1820, predictedAmount: 1820, rangeLow: 1700, rangeHigh: 1940 },
    { month: "Aug 2026", actualAmount: 1910, predictedAmount: 1910, rangeLow: 1800, rangeHigh: 2020 },
    { month: "Sep 2026", actualAmount: 1740, predictedAmount: 1740, rangeLow: 1600, rangeHigh: 1880 },
    { month: "Oct 2026", actualAmount: 1894, predictedAmount: 1894, rangeLow: 1750, rangeHigh: 2030 },
    { month: "Nov 2026", predictedAmount: 1810, rangeLow: 1650, rangeHigh: 1970 },
    { month: "Dec 2026", predictedAmount: 2150, rangeLow: 1900, rangeHigh: 2400 },
    { month: "Jan 2027", predictedAmount: 1720, rangeLow: 1480, rangeHigh: 1960 }
  ],
  anomalies: [
    {
      id: "an-201",
      date: "2026-10-12",
      description: "GreenSolar Grid Home Power",
      amount: 280.00,
      reason: "Your utility bill is 65% higher than seasonal baseline of $170 due to climate dome heating surge.",
      severity: "medium"
    }
  ],
  subscriptions: [
    {
      id: "sub-201",
      service: "Aero-Express Delivery Premium",
      amount: 48.00,
      frequency: "Monthly",
      isPotentialUnused: false,
      reason: "Highly utilized for grocery drops."
    },
    {
      id: "sub-202",
      service: "Cyber-Athletics Gym Pass",
      amount: 90.00,
      frequency: "Monthly",
      isPotentialUnused: true,
      reason: "No entry logs scanned at the turnstiles for the entire statement period."
    }
  ],
  optimization: [
    {
      id: "tip-201",
      title: "Utility Energy Storage Balance",
      category: "Bills & Utilities",
      description: "GreenSolar Power charges 2.5x higher rates during peak grid hours. Your smart hub is currently dumping charge during low-cost slots.",
      actionableStep: "Sync your carbon credit card automation tool to discharge your household accumulator battery during high-tariff periods.",
      projectedSavings: "$45.00 / month",
      severity: "high"
    },
    {
      id: "tip-202",
      title: "Downgrade Idle Gym Membership",
      category: "Health & Wellness",
      description: "You paid $90.00 to Cyber-Athletics, but had zero visits. They have a Pay-As-You-Scan tier at $10.00 per entry.",
      actionableStep: "Contact Gym AI or toggle membership level inside their terminal to avoid standard automatic renewals.",
      projectedSavings: "$90.00 / month",
      severity: "high"
    }
  ]
};

export const SPECTER_CRYPTON_DATA: AnalyticalDashboardData = {
  summary: {
    cardName: "Specter Crypton Obsidian Black",
    cardHolder: "[NAME REDACTED]",
    statementPeriod: "Sep 20, 2026 - Oct 19, 2026",
    creditLimit: 100000,
    totalSpent: 12890.00,
    payments: 10000.00,
    newBalance: 2890.00,
    pointsBalance: 512000,
    cashbackEarned: 386.70,
    rewardsType: "miles"
  },
  transactions: [
    { id: "tx-301", date: "2026-09-22", description: "Hyperion Orbital Transit Core", amount: 4800.00, category: "Travel", transactionType: "debit", pointsAccrued: 24000 },
    { id: "tx-302", date: "2026-09-25", description: "Obsidian Private Jet Terminal", amount: 2500.00, category: "Travel", transactionType: "debit", pointsAccrued: 12500 },
    { id: "tx-303", date: "2026-09-28", description: "The Grand Cyber-Pavilion Cafe", amount: 310.00, category: "Food & Dining", transactionType: "debit", pointsAccrued: 930 },
    { id: "tx-304", date: "2026-10-02", description: "Synthesized Diamond Tailoring", amount: 3200.00, category: "Shopping", transactionType: "debit", pointsAccrued: 9600 },
    { id: "tx-305", date: "2026-10-04", description: "Hologram Sotheby's Art", amount: 1500.00, category: "Shopping", transactionType: "debit", pointsAccrued: 4500 },
    { id: "tx-306", date: "2026-10-10", description: "Bio-Genetics Regeneration Clinic", amount: 480.00, category: "Health & Wellness", transactionType: "debit", pointsAccrued: 1440 },
    { id: "tx-307", date: "2026-10-14", description: "Singularity Server Cores", amount: 100.00, category: "Services & Subscriptions", transactionType: "debit", pointsAccrued: 200 }
  ],
  categories: [
    { category: "Travel", amount: 7300.00, percentage: 56.6, color: "#00ff66" },
    { category: "Shopping", amount: 4700.00, percentage: 36.5, color: "#00f0ff" },
    { category: "Food & Dining", amount: 310.00, percentage: 2.4, color: "#ffe600" },
    { category: "Health & Wellness", amount: 480.00, percentage: 3.7, color: "#ff0077" },
    { category: "Services & Subscriptions", amount: 100.00, percentage: 0.8, color: "#ec4899" }
  ],
  forecast: [
    { month: "Jun 2026", actualAmount: 8500, predictedAmount: 8500, rangeLow: 7800, rangeHigh: 9200 },
    { month: "Jul 2026", actualAmount: 11200, predictedAmount: 11200, rangeLow: 10000, rangeHigh: 12400 },
    { month: "Aug 2026", actualAmount: 9400, predictedAmount: 9400, rangeLow: 8500, rangeHigh: 10300 },
    { month: "Sep 2026", actualAmount: 7600, predictedAmount: 7600, rangeLow: 6800, rangeHigh: 8400 },
    { month: "Oct 2026", actualAmount: 12890, predictedAmount: 12890, rangeLow: 12000, rangeHigh: 13800 },
    { month: "Nov 2026", predictedAmount: 8800, rangeLow: 7200, rangeHigh: 10400 },
    { month: "Dec 2026", predictedAmount: 14500, rangeLow: 12000, rangeHigh: 17000 },
    { month: "Jan 2027", predictedAmount: 8100, rangeLow: 6300, rangeHigh: 9900 }
  ],
  anomalies: [
    {
      id: "an-301",
      date: "2026-09-22",
      description: "Hyperion Orbital Transit Core",
      amount: 4800.00,
      reason: "Flight expense is 150% above your average Travel transaction ($1920).",
      severity: "high"
    }
  ],
  subscriptions: [
    {
      id: "sub-301",
      service: "Singularity Server Cores",
      amount: 100.00,
      frequency: "Monthly",
      isPotentialUnused: false,
      reason: "High processing cluster utilization."
    }
  ],
  optimization: [
    {
      id: "tip-301",
      title: "Utilize Obsidian Jet Club Points",
      category: "Travel",
      description: "You settled $2,500.00 directly to Obsidian Jet Terminal. The Specter portal gives 5x miles if booked using the concierge.",
      actionableStep: "Request retroactive miles mapping through the obsidian personal advisor. Points yield 12,500 miles worth $125 flight credits.",
      projectedSavings: "12,500 Miles",
      severity: "medium"
    }
  ]
};

export const SBI_CARD_STATEMENT_DATA: AnalyticalDashboardData = {
  summary: {
    cardName: "SimplyCLICK SBI Card",
    cardHolder: "[NAME REDACTED]",
    statementPeriod: "14 Dec 2023 to 13 Jan 2024",
    creditLimit: 221000.00,
    totalSpent: 16125.00,
    payments: 2333.00,
    newBalance: 16125.00,
    pointsBalance: 4723,
    cashbackEarned: 160.00,
    rewardsType: "points",
    currencySymbol: "₹"
  },
  transactions: [
    { id: "sbi-tx-1", date: "2024-07-02", description: "PAYMENT RECEIVED 000BD014184BAEAAAE9GUUN", amount: -2333.00, category: "Other", transactionType: "credit", pointsAccrued: 0 },
    { id: "sbi-tx-2", date: "2024-07-16", description: "OPTIVAL HEALTH SOLUTIO BANGALORE IN", amount: 978.00, category: "Health & Wellness", transactionType: "debit", pointsAccrued: 10 },
    { id: "sbi-tx-3", date: "2024-07-21", description: "AMAZON PAY INDIA PRIVA Bangalore IN", amount: 9988.20, category: "Shopping", transactionType: "debit", pointsAccrued: 100 },
    { id: "sbi-tx-4", date: "2024-07-21", description: "AMAZON PAY INDIA PRIVA Bangalore IN", amount: 5158.80, category: "Shopping", transactionType: "debit", pointsAccrued: 50 }
  ],
  categories: [
    { category: "Shopping", amount: 15147.00, percentage: 93.9, color: "#00f0ff" },
    { category: "Health & Wellness", amount: 978.00, percentage: 6.1, color: "#ff0077" }
  ],
  forecast: [
    { month: "Mar 2024", actualAmount: 12400, predictedAmount: 12400, rangeLow: 11000, rangeHigh: 13800 },
    { month: "Apr 2024", actualAmount: 14200, predictedAmount: 14200, rangeLow: 13000, rangeHigh: 15500 },
    { month: "May 2024", actualAmount: 11800, predictedAmount: 11800, rangeLow: 10500, rangeHigh: 13000 },
    { month: "Jun 2024", actualAmount: 2333, predictedAmount: 2333, rangeLow: 2000, rangeHigh: 2700 },
    { month: "Jul 2024", actualAmount: 16125, predictedAmount: 16125, rangeLow: 15000, rangeHigh: 17200 },
    { month: "Aug 2024", predictedAmount: 14500, rangeLow: 12000, rangeHigh: 17000 },
    { month: "Sep 2024", predictedAmount: 15200, rangeLow: 13000, rangeHigh: 18000 },
    { month: "Oct 2024", predictedAmount: 14000, rangeLow: 11500, rangeHigh: 16500 }
  ],
  anomalies: [
    {
      id: "sbi-an-1",
      date: "2024-07-21",
      description: "AMAZON PAY INDIA PRIVA (Same-Day High Velocity)",
      amount: 15147.00,
      reason: "Two high-value Amazon Pay transactions (₹9,988.20 and ₹5,158.80) processed on the same date, comprising 93.9% of total monthly charges.",
      severity: "medium"
    }
  ],
  subscriptions: [
    {
      id: "sbi-sub-1",
      service: "Optival Health Solutio (Pharmacy Recurring Refills)",
      amount: 978.00,
      frequency: "Monthly",
      isPotentialUnused: false,
      reason: "Essential recurring health and pharmaceutical supply charges detected."
    }
  ],
  optimization: [
    {
      id: "sbi-tip-1",
      title: "Optimize Rewards on Online Shopping",
      category: "Shopping",
      description: "Your SimplySAVE SBI Card provides 10x reward points on Dining, Groceries, and Departmental Stores. Amazon Pay wallet transactions yield standard 1x points.",
      actionableStep: "Route Amazon merchant purchases through cobranded SBI SimplyCLICK or direct departmental merchant codes to unlock 10x multiplier points.",
      projectedSavings: "1,500 Bonus Points / Month",
      severity: "high"
    },
    {
      id: "sbi-tip-2",
      title: "Avail Full Statement Due Waiver",
      category: "Bills & Utilities",
      description: "Your Total Amount Due is ₹16,125.00 with a Minimum Amount Due of ₹806.00. Paying only MAD incurs finance charges of 3.50% p.m. (42% p.a.).",
      actionableStep: "Settle the full ₹16,125.00 on or before August 14, 2024 via UPI / NEFT to retain the interest-free grace window.",
      projectedSavings: "₹564.38 / month in Finance Charges",
      severity: "high"
    }
  ]
};

export const CARD_SAMPLES: Record<string, AnalyticalDashboardData> = {
  sbi: SBI_CARD_STATEMENT_DATA,
  nexus: NEXUS_QUANTUM_DATA,
  solar: APEX_SOLAR_DATA,
  specter: SPECTER_CRYPTON_DATA
};
