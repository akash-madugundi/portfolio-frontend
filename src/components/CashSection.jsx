import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, CreditCard } from 'lucide-react';
import useCash from '../hooks/useCash';

const CashSection = () => {
  const { cashEntries, totalCash, loading, error } = useCash();

  if (loading) return <div className="glass-card rounded-2xl p-6 h-64 animate-pulse" />;
  if (error) return <div className="glass-card rounded-2xl p-6 border-red-500/30 text-red-400">Error: {error}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl p-6 md:p-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Cash Holdings</h2>
            <p className="text-slate-400 text-sm">Liquid assets & savings</p>
          </div>
        </div>

        <div className="relative overflow-hidden bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 rounded-2xl p-6 min-w-[280px]">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <CreditCard className="w-24 h-24 text-emerald-400" />
          </div>
          <p className="text-emerald-300 text-sm font-medium mb-1">Total Available Cash</p>
          <p className="text-4xl font-bold text-white tracking-tight">
            ${totalCash.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cashEntries.map((entry, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.02 }}
            className="bg-slate-800/50 border border-slate-700 hover:border-emerald-500/30 rounded-xl p-5 transition-all"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-emerald-400 font-medium">{entry.source || 'Unknown'}</span>
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center">
                <span className="text-xs text-slate-500">USD</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-white">
              ${(entry.amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CashSection;