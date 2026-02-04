import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, TrendingUp, TrendingDown, Layers } from 'lucide-react';
import useStocks from '../hooks/useStocks';

const StocksSection = () => {
  const { stocks, stocksProfit, loading, error } = useStocks();
  const [expandedTickers, setExpandedTickers] = useState(new Set());

  const toggleExpand = (ticker) => {
    const newExpanded = new Set(expandedTickers);
    if (newExpanded.has(ticker)) {
      newExpanded.delete(ticker);
    } else {
      newExpanded.add(ticker);
    }
    setExpandedTickers(newExpanded);
  };

  const groupedStocks = stocks.reduce((acc, stock) => {
    if (!acc[stock.ticker]) {
      acc[stock.ticker] = [];
    }
    acc[stock.ticker].push(stock);
    return acc;
  }, {});

  if (loading) return <div className="glass-card rounded-2xl p-6 h-64 animate-pulse" />;
  if (error) return <div className="glass-card rounded-2xl p-6 border-red-500/30 text-red-400">Error: {error}</div>;

  const totalProfit = stocks.reduce(
    (sum, stock) => sum + (stock.profitLoss || 0),
    0
  );

  const totalInvested = stocks.reduce(
    (sum, stock) => sum + (stock.investedAmount || 0),
    0
  );

  const totalReturn =
    totalInvested > 0 ? (totalProfit / totalInvested) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl p-6 md:p-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Stocks Portfolio</h2>
            <p className="text-slate-400 text-sm">Equity holdings & performance</p>
          </div>
        </div>
        
        <div className="flex gap-6">
          <div className="text-right">
            <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Total P/L</span>
            <span className={`text-lg font-bold flex items-center justify-end gap-1 ${totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {totalProfit >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              ${Math.abs(totalProfit).toLocaleString()}
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Return</span>
            <span className={`text-lg font-bold ${totalReturn >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {totalReturn >= 0 ? '+' : ''}{totalReturn.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full">
          <thead className="bg-slate-900/50">
            <tr>
              <th className="text-left py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Ticker</th>
              <th className="text-right py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Qty</th>
              <th className="text-right py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Price</th>
              <th className="text-right py-4 px-6 text-slate-400 font-medium text-sm uppercase tracking-wider">Market Value</th>
              <th className="w-12"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {Object.entries(groupedStocks).map(([ticker, stockEntries]) => {
              const totalQuantity = stockEntries.reduce((sum, s) => sum + (s.quantity || 0), 0);
              const currentPrice = stockEntries[0]?.currentPrice || 0;
              const marketValue = totalQuantity * currentPrice;
              const isExpanded = expandedTickers.has(ticker);

              return (
                <React.Fragment key={ticker}>
                  <motion.tr
                    layout
                    whileHover={{ backgroundColor: 'rgba(30, 41, 59, 0.5)' }}
                    onClick={() => toggleExpand(ticker)}
                    className="cursor-pointer group transition-colors"
                  >
                    <td className="py-5 px-6">
                      <span className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">{ticker}</span>
                    </td>
                    <td className="py-5 px-6 text-right text-slate-300 font-medium">{totalQuantity}</td>
                    <td className="py-5 px-6 text-right text-slate-300">${currentPrice.toFixed(2)}</td>
                    <td className="py-5 px-6 text-right text-white font-bold tracking-tight">
                      ${marketValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="py-5 px-6 text-right">
                      <div className={`p-1 rounded-full bg-slate-800 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      </div>
                    </td>
                  </motion.tr>

                  <AnimatePresence>
                    {isExpanded && (
                      <tr>
                        <td colSpan="5" className="p-0 border-none">
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden bg-slate-900/30 shadow-inner"
                          >
                            <div className="p-4 bg-slate-900/50">
                              <table className="w-full text-sm">
                                <thead>
                                  <tr>
                                    <th className="text-left py-2 px-6 text-slate-500 font-medium">Buy Price</th>
                                    <th className="text-right py-2 px-6 text-slate-500 font-medium">Qty</th>
                                    <th className="text-right py-2 px-6 text-slate-500 font-medium">Invested</th>
                                    <th className="text-right py-2 px-6 text-slate-500 font-medium">Profit/Loss</th>
                                    <th className="text-right py-2 px-6 text-slate-500 font-medium">Return</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {stockEntries.map((entry, idx) => {
                                    const invested = (entry.buyPrice || 0) * (entry.quantity || 0);
                                    const currentValue = (entry.currentPrice || 0) * (entry.quantity || 0);
                                    const profitLoss = currentValue - invested;
                                    const returnPercent = invested > 0 ? (profitLoss / invested) * 100 : 0;

                                    return (
                                      <tr key={idx} className="border-b border-slate-800/50 last:border-0 hover:bg-slate-800/30">
                                        <td className="py-3 px-6 text-slate-300 font-mono">${entry.buyPrice?.toFixed(2)}</td>
                                        <td className="py-3 px-6 text-right text-slate-300 font-mono">{entry.quantity}</td>
                                        <td className="py-3 px-6 text-right text-slate-300 font-mono">${invested.toFixed(2)}</td>
                                        <td className={`py-3 px-6 text-right font-medium font-mono ${profitLoss >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                          {profitLoss >= 0 ? '+' : ''}${profitLoss.toFixed(2)}
                                        </td>
                                        <td className={`py-3 px-6 text-right font-bold font-mono ${returnPercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                          {returnPercent >= 0 ? '+' : ''}{returnPercent.toFixed(2)}%
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default StocksSection;