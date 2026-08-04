import React from 'react';
import { Transaction } from '../types';
import { useState, useMemo } from 'react';
import { Search, ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TransactionGridProps {
  transactions: Transaction[];
  currencySymbol?: string;
}

export default function TransactionGrid({ transactions, currencySymbol = '$' }: TransactionGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortField, setSortField] = useState<'date' | 'amount' | 'description'>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  // Dynamically extract active categories
  const categoriesList = useMemo(() => {
    const list = new Set(transactions.map(t => t.category));
    return ['all', ...Array.from(list)];
  }, [transactions]);

  // Handle Sort Change
  const triggerSort = (field: 'date' | 'amount' | 'description') => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Filter & Sort Transactions
  const processedTransactions = useMemo(() => {
    return transactions
      .filter(tx => {
        const matchesSearch = 
          tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tx.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || tx.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        let modifier = sortDirection === 'asc' ? 1 : -1;
        if (sortField === 'date') {
          return (new Date(a.date).getTime() - new Date(b.date).getTime()) * modifier;
        }
        if (sortField === 'amount') {
          return (a.amount - b.amount) * modifier;
        }
        return a.description.localeCompare(b.description) * modifier;
      });
  }, [transactions, searchQuery, selectedCategory, sortField, sortDirection]);

  return (
    <div className="glass-panel rounded-xl border border-slate-200/80 dark:border-white/5 overflow-hidden flex flex-col h-[520px]">
      {/* TOOLBAR */}
      <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/5 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-slate-50 dark:bg-slate-950/30">
        <div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-widest block font-bold">LEDGER STREAM</span>
          <h2 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
            Parsed Ledger
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          {/* SEARCH */}
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Query merchant/category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5 pl-9 pr-4 py-1.5 rounded-lg text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 w-full sm:w-60 font-mono transition-colors shadow-sm"
            />
          </div>

          {/* CATEGORY FILTER */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5 px-3 py-1.5 rounded-lg text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-cyan-500/50 font-mono w-full sm:w-auto cursor-pointer shadow-sm"
            >
              {categoriesList.map(cat => (
                <option key={cat} value={cat} className="bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300">
                  {cat === 'all' ? 'All Classes' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* LEDGER GRID HEADERS */}
      <div className="px-6 py-3 border-b border-slate-200/80 dark:border-white/5 bg-slate-100/40 dark:bg-slate-950/20 grid grid-cols-12 text-[10px] text-slate-500 dark:text-slate-400 font-mono tracking-wider uppercase font-bold">
        <button onClick={() => triggerSort('date')} className="col-span-2 text-left flex items-center gap-1 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer">
          DATE <ArrowUpDown className="w-3 h-3 text-slate-400" />
        </button>
        <button onClick={() => triggerSort('description')} className="col-span-5 text-left flex items-center gap-1 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer">
          MERCHANT DESCRIPTION <ArrowUpDown className="w-3 h-3 text-slate-400" />
        </button>
        <div className="col-span-2 text-left">CATEGORY</div>
        <button onClick={() => triggerSort('amount')} className="col-span-3 text-right flex items-center justify-end gap-1 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer">
          AMOUNT <ArrowUpDown className="w-3 h-3 text-slate-400" />
        </button>
      </div>

      {/* LEDGER ENTRIES */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-white/5">
        {processedTransactions.length > 0 ? (
          <AnimatePresence>
            {processedTransactions.map((tx, idx) => {
              const isCredit = tx.transactionType === 'credit';
              const displayAmt = Math.abs(tx.amount).toFixed(2);
              
              return (
                <motion.div
                  key={tx.id || idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.3) }}
                  className="px-6 py-3.5 grid grid-cols-12 items-center hover:bg-slate-50/40 dark:hover:bg-white/[0.02] transition-colors group relative"
                >
                  {/* Glowing vertical row accent for Credits */}
                  <div className={`absolute left-0 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity ${isCredit ? 'bg-emerald-500' : 'bg-cyan-500'}`} />
                  
                  {/* Date */}
                  <div className="col-span-2 text-xs font-mono text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-300 transition-colors">
                    {tx.date}
                  </div>
                  
                  {/* Description */}
                  <div className="col-span-5 text-xs font-bold text-slate-800 dark:text-white pr-4 flex flex-col justify-center">
                    <span className="truncate">{tx.description}</span>
                    {tx.cardName && (
                      <span className="text-[9px] font-mono text-cyan-600 dark:text-cyan-400 font-semibold truncate">
                        💳 {tx.cardName}
                      </span>
                    )}
                  </div>
                  
                  {/* Category Chip */}
                  <div className="col-span-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border border-slate-200 dark:border-white/5 bg-slate-100/50 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300">
                      {tx.category}
                    </span>
                  </div>
                  
                  {/* Amount & Points */}
                  <div className="col-span-3 text-right">
                    <span className={`text-xs font-mono font-bold tracking-tight ${isCredit ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400'}`}>
                      {isCredit ? '+' : '-'}{currencySymbol}{displayAmt}
                    </span>
                    {tx.pointsAccrued !== undefined && tx.pointsAccrued !== 0 && (
                      <span className="block text-[9px] font-mono text-amber-600 dark:text-amber-500/80 font-bold">
                        {tx.pointsAccrued > 0 ? `+${tx.pointsAccrued}` : tx.pointsAccrued} XP
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400 dark:text-slate-500 font-mono text-xs">
            <p>No transactions match the active telemetry criteria.</p>
            <p className="mt-1 text-[11px] text-slate-500">Refine your query filter above.</p>
          </div>
        )}
      </div>

      {/* METRIC SUBFOOTER */}
      <div className="px-6 py-3 border-t border-slate-200/80 dark:border-white/5 bg-slate-50 dark:bg-slate-950/40 flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400 font-mono font-bold">
        <span>LEDGER STREAM ONLINE: {processedTransactions.length} RECORDED</span>
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
            Spent: {currencySymbol}{Math.round(transactions.filter(t => t.transactionType === 'debit').reduce((acc, t) => acc + t.amount, 0)).toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            Credits: {currencySymbol}{Math.round(Math.abs(transactions.filter(t => t.transactionType === 'credit').reduce((acc, t) => acc + t.amount, 0))).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
