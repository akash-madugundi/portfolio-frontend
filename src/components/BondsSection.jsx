import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, ShieldCheck } from 'lucide-react';
import useBonds from '../hooks/useBonds';

const BondsSection = () => {
  const { bonds, loading, error } = useBonds();

  if (loading) return <div className="glass-card rounded-2xl p-6 h-64 animate-pulse" />;
  if (error) return <div className="glass-card rounded-2xl p-6 border-red-500/30 text-red-400">Error: {error}</div>;

  const totalBondsValue = bonds.reduce((sum, bond) => {
    const principal = bond.principal || 0;
    const rate = bond.interestRate || 0;
    const interest = principal * (rate / 100);
    return sum + principal + interest;
  }, 0);

  const totalAccruedInterest = bonds.reduce((sum, bond) => sum + (bond.principal || 0) * ((bond.interestRate || 0) / 100), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl p-6 md:p-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Bonds & Fixed Income</h2>
            <p className="text-slate-400 text-sm">Low risk, steady returns</p>
          </div>
        </div>

        <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl px-4 py-2 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-violet-400" />
          <div className="text-right">
            <span className="text-xs text-violet-300 block">Total Accrued Interest</span>
            <span className="text-lg font-bold text-white">${totalAccruedInterest.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full">
          <thead className="bg-slate-900/50">
            <tr>
              <th className="text-left py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Bond Name</th>
              <th className="text-right py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Principal</th>
              <th className="text-right py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Rate</th>
              <th className="text-right py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Maturity Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {bonds.map((bond, idx) => {
              const principal = bond.principal || 0;
              const rate = bond.interestRate || 0;
              const currentValue = principal + (principal * (rate / 100));

              return (
                <motion.tr
                  key={idx}
                  whileHover={{ backgroundColor: 'rgba(30, 41, 59, 0.5)' }}
                  className="transition-colors hover:bg-slate-800/50"
                >
                  <td className="py-5 px-6 font-semibold text-violet-200">{bond.name || 'Unnamed Bond'}</td>
                  <td className="py-5 px-6 text-right text-slate-300 font-mono">
                    ${principal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-5 px-6 text-right">
                    <span className="bg-violet-500/20 text-violet-300 px-2 py-1 rounded text-sm font-medium">
                      {rate.toFixed(2)}%
                    </span>
                  </td>
                  <td className="py-5 px-6 text-right text-white font-bold font-mono tracking-tight">
                    ${currentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default BondsSection;