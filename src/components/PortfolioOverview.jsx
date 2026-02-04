import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, PieChart, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import useStocks from '../hooks/useStocks';
import useBonds from '../hooks/useBonds';
import useCash from '../hooks/useCash';
import { cn } from '../lib/utils';

// Animated Number Component
const AnimatedNumber = ({ value, prefix = '', suffix = '', className }) => {
  let displayValue = value;
  // Simple animation simulation since we can't easily hook into raw framer motion value changes for text rendering without more complex setup
  // For this demo, we'll just render the value directly but wrapped in a motion span for entrance
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      key={value} // Re-animate on change
      className={className}
    >
      {prefix}{value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{suffix}
    </motion.span>
  );
};

const MetricCard = ({ title, value, subValue, icon: Icon, trend, delay, colorClass }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
    className="glass-card rounded-2xl p-6 relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${colorClass}`}>
      <Icon className="w-24 h-24" />
    </div>
    
    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-3 rounded-xl bg-opacity-20 backdrop-blur-md ${colorClass} bg-white`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-lg font-medium text-slate-300">{title}</h3>
      </div>
      
      <div className="flex flex-col gap-1">
        <div className="text-4xl font-bold text-white tracking-tight">
          <AnimatedNumber value={value} prefix="$" />
        </div>
        {subValue && (
          <div className={cn(
            "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full w-fit mt-2",
            trend === 'up' ? "bg-green-500/20 text-green-400" : 
            trend === 'down' ? "bg-red-500/20 text-red-400" : "bg-slate-700/50 text-slate-400"
          )}>
            {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : 
             trend === 'down' ? <ArrowDownRight className="w-3 h-3" /> : null}
            {subValue}
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

const PortfolioOverview = () => {
  const { stocks, stocksProfit, loading: stocksLoading } = useStocks();
  const { bonds, loading: bondsLoading } = useBonds();
  const { totalCash, loading: cashLoading } = useCash();

  const loading = stocksLoading || bondsLoading || cashLoading;

  // Calculations
  const totalStocksValue = stocks.reduce((sum, stock) => sum + (stock.currentPrice || 0) * (stock.quantity || 0), 0);
  const totalBondsValue = bonds.reduce((sum, bond) => {
    const principal = bond.principal || 0;
    const rate = bond.interestRate || 0;
    const interest = principal * (rate / 100);
    return sum + principal + interest;
  }, 0);

  const totalPortfolioValue = totalStocksValue + totalBondsValue + totalCash;
  const stocksPercentage = totalPortfolioValue > 0 ? (totalStocksValue / totalPortfolioValue) * 100 : 0;
  const bondsPercentage = totalPortfolioValue > 0 ? (totalBondsValue / totalPortfolioValue) * 100 : 0;
  const cashPercentage = totalPortfolioValue > 0 ? (totalCash / totalPortfolioValue) * 100 : 0;

  const totalGainLoss = stocksProfit?.totalProfit || 0;
  const totalInvested = stocks.reduce((sum, stock) => sum + (stock.buyPrice || 0) * (stock.quantity || 0), 0);
  const overallReturn = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;

  if (loading) {
    return (
      <div className="w-full py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card rounded-2xl p-6 animate-pulse h-48" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          Portfolio Overview
        </h1>
        <p className="text-slate-400 text-lg">Real-time market analysis & performance tracking</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard
          title="Total Net Worth"
          value={totalPortfolioValue}
          icon={DollarSign}
          delay={0.1}
          colorClass="bg-blue-500"
        />
        <MetricCard
          title="Total Gain/Loss"
          value={Math.abs(totalGainLoss)} // Display absolute value, sign handled by trend
          prefix={totalGainLoss < 0 ? '-$' : '+$'}
          icon={TrendingUp}
          trend={totalGainLoss >= 0 ? 'up' : 'down'}
          subValue={totalGainLoss >= 0 ? 'Profit' : 'Loss'}
          delay={0.2}
          colorClass={totalGainLoss >= 0 ? 'bg-emerald-500' : 'bg-red-500'}
        />
        <MetricCard
          title="Overall Return"
          value={Math.abs(overallReturn)}
          prefix={overallReturn >= 0 ? '+' : '-'}
          suffix="%"
          icon={PieChart}
          trend={overallReturn >= 0 ? 'up' : 'down'}
          subValue="ROI"
          delay={0.3}
          colorClass="bg-violet-500"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Wallet className="w-5 h-5 text-teal-400" />
            Asset Allocation
          </h3>
          <span className="text-slate-400 text-sm">Real-time distribution</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Stocks', percent: stocksPercentage, value: totalStocksValue, color: 'bg-blue-500', text: 'text-blue-400' },
            { label: 'Bonds', percent: bondsPercentage, value: totalBondsValue, color: 'bg-violet-500', text: 'text-violet-400' },
            { label: 'Cash', percent: cashPercentage, value: totalCash, color: 'bg-emerald-500', text: 'text-emerald-400' }
          ].map((item) => (
            <div key={item.label} className="relative group">
              <div className="flex justify-between items-end mb-2">
                <span className={`text-lg font-medium ${item.text}`}>{item.label}</span>
                <span className="text-2xl font-bold text-white">{item.percent.toFixed(1)}%</span>
              </div>
              
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.percent}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={`h-full ${item.color} relative`}
                >
                  <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]" />
                </motion.div>
              </div>
              
              <p className="mt-2 text-slate-400 text-sm">
                ${item.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PortfolioOverview;