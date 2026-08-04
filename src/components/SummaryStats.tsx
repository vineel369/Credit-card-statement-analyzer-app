import React from 'react';
import { StatementSummary } from '../types';
import { CreditCard, Zap, Percent, ShieldCheck, ArrowUpRight, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface SummaryStatsProps {
  summary: StatementSummary;
}

export default function SummaryStats({ summary }: SummaryStatsProps) {
  const utilizationRate = summary.creditLimit > 0 ? Math.round((summary.totalSpent / summary.creditLimit) * 100) : 0;
  const currencySymbol = summary.currencySymbol || (summary.cardName.toLowerCase().includes('sbi') ? '₹' : '$');
  
  // Choose thematic highlights based on rewards type
  const isPoints = summary.rewardsType === 'points';
  const isCashback = summary.rewardsType === 'cashback';
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* CARD IDENTITY */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-panel p-5 rounded-xl border border-slate-200/80 dark:border-white/5 relative overflow-hidden flex flex-col justify-between h-40 group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-cyan-500/10 transition-colors" />
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs text-slate-400 dark:text-slate-500 tracking-wider font-mono font-bold">ACTIVE MODULE</span>
            <h3 className="text-base font-extrabold text-slate-800 dark:text-white mt-1 leading-tight">{summary.cardName}</h3>
          </div>
          <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
            <CreditCard className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          </div>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono block font-semibold">CARDHOLDER AUTHORITY</span>
          <span className="text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300 font-mono">
            {summary.cardHolder && !summary.cardHolder.includes('REDACTED') ? '[NAME REDACTED]' : summary.cardHolder}
          </span>
        </div>
      </motion.div>

      {/* TOTAL SPENT */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="glass-panel p-5 rounded-xl border border-slate-200/80 dark:border-white/5 relative overflow-hidden flex flex-col justify-between h-40 group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-rose-500/10 transition-colors" />
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs text-slate-400 dark:text-slate-500 tracking-wider font-mono font-bold">CYCLE LIQUIDITY</span>
            <span className="text-xl font-black text-slate-800 dark:text-white mt-1 block tracking-tight font-mono">
              {currencySymbol}{summary.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="p-2 bg-rose-500/10 rounded-lg border border-rose-500/20">
            <Zap className="w-5 h-5 text-rose-500 dark:text-rose-400" />
          </div>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono block font-semibold">STATEMENT PERIOD</span>
          <span className="text-xs text-slate-600 dark:text-slate-400 font-mono font-bold">{summary.statementPeriod}</span>
        </div>
      </motion.div>

      {/* CREDIT CAPACITY */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="glass-panel p-5 rounded-xl border border-slate-200/80 dark:border-white/5 relative overflow-hidden flex flex-col justify-between h-40 group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/10 transition-colors" />
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs text-slate-400 dark:text-slate-500 tracking-wider font-mono font-bold">CREDIT CAPACITY</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-lg font-extrabold text-slate-800 dark:text-white font-mono">{currencySymbol}{summary.creditLimit.toLocaleString()}</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-extrabold flex items-center">
                <Percent className="w-2.5 h-2.5" /> {utilizationRate}% Utilized
              </span>
            </div>
          </div>
          <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
        <div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden mb-1">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(utilizationRate, 100)}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`h-full rounded-full ${utilizationRate > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono font-bold">
            <span>USED: {currencySymbol}{summary.totalSpent.toLocaleString()}</span>
            <span>LIMIT: {currencySymbol}{summary.creditLimit.toLocaleString()}</span>
          </div>
        </div>
      </motion.div>

      {/* REWARDS MATRICES */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="glass-panel p-5 rounded-xl border border-slate-200/80 dark:border-white/5 relative overflow-hidden flex flex-col justify-between h-40 group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-amber-500/10 transition-colors" />
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs text-slate-400 dark:text-slate-500 tracking-wider font-mono font-bold">ACCRUED BENEFIT</span>
            {isPoints && (
              <span className="text-xl font-black text-amber-600 dark:text-amber-400 mt-1 block tracking-tight font-mono">
                {summary.pointsBalance.toLocaleString()} <span className="text-xs text-slate-500">PTS</span>
              </span>
            )}
            {isCashback && (
              <span className="text-xl font-black text-amber-600 dark:text-amber-400 mt-1 block tracking-tight font-mono">
                {currencySymbol}{summary.cashbackEarned.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            )}
            {!isPoints && !isCashback && (
              <span className="text-xl font-black text-amber-600 dark:text-amber-400 mt-1 block tracking-tight font-mono">
                {summary.pointsBalance.toLocaleString()} <span className="text-xs text-slate-500">MILES</span>
              </span>
            )}
          </div>
          <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20">
            <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono block font-semibold">REWARDS VALUATION</span>
          <span className="text-xs text-slate-600 dark:text-slate-400 font-mono font-bold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            Estimated value: {isCashback ? `${currencySymbol}${summary.cashbackEarned.toFixed(2)}` : `${currencySymbol}${(summary.pointsBalance * 0.25).toFixed(0)} Value`}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
