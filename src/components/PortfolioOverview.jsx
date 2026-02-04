import React from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  PieChart,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import usePortfolio from '../hooks/usePortfolio';
import { cn } from '../lib/utils';

/* ---------- Animated Number ---------- */
const AnimatedNumber = ({ value, prefix = '', suffix = '', className }) => {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={className}
    >
      {prefix}
      {Number(value).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
      {suffix}
    </motion.span>
  );
};

/* ---------- Metric Card ---------- */
const MetricCard = ({
  title,
  value,
  icon: Icon,
  trend,
  subValue,
  delay = 0,
  colorClass,
  prefix = '$',
  suffix = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
    className="glass-card rounded-2xl p-6 relative overflow-hidden group"
  >
    <div
      className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${colorClass}`}
    >
      <Icon className="w-24 h-24" />
    </div>

    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-3 rounded-xl bg-white/20 ${colorClass}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-lg font-medium text-slate-300">{title}</h3>
      </div>

      <div className="text-4xl font-bold text-white tracking-tight">
        <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
      </div>

      {subValue && (
        <div
          className={cn(
            'flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full w-fit mt-3',
            trend === 'up'
              ? 'bg-emerald-500/20 text-emerald-400'
              : 'bg-red-500/20 text-red-400'
          )}
        >
          {trend === 'up' ? (
            <ArrowUpRight className="w-3 h-3" />
          ) : (
            <ArrowDownRight className="w-3 h-3" />
          )}
          {subValue}
        </div>
      )}
    </div>
  </motion.div>
);

/* ---------- Portfolio Overview ---------- */
const PortfolioOverview = () => {
  const { stocks, bonds, cash, summary, loading, error } = usePortfolio();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="glass-card rounded-2xl p-6 animate-pulse h-48"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card rounded-2xl p-6 border-red-500/30 text-red-400">
        Error: {error}
      </div>
    );
  }

  /* ---------- Backend-driven values ---------- */
  const totalStocksValue = stocks.reduce(
    (sum, s) => sum + (s.currentValue || 0),
    0
  );

  console.log("total val in overview: " + stocks);

  const totalBondsValue = bonds.reduce(
    (sum, b) => sum + (b.currentValue || 0),
    0
  );
  const totalCashValue = cash.reduce(
    (sum, c) => sum + (c.amount || 0),
    0
  );

  const totalPortfolioValue = summary.currentValue;
  const totalGainLoss = summary.profitLoss;
  const overallReturn = summary.returnPercent;

  const stocksPercentage = (totalStocksValue / totalPortfolioValue) * 100;
  const bondsPercentage = (totalBondsValue / totalPortfolioValue) * 100;
  const cashPercentage = (totalCashValue / totalPortfolioValue) * 100;

  return (
    <div className="w-full py-8">
      {/* ---------- Header ---------- */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          Portfolio Overview
        </h1>
        <p className="text-slate-400 text-lg">
          Real-time market analysis & performance tracking
        </p>
      </motion.div>

      {/* ---------- Metrics ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard
          title="Total Net Worth"
          value={totalPortfolioValue}
          icon={DollarSign}
          colorClass="bg-blue-500"
          delay={0.1}
        />

        <MetricCard
          title="Total Gain / Loss"
          value={Math.abs(totalGainLoss)}
          icon={TrendingUp}
          trend={totalGainLoss >= 0 ? 'up' : 'down'}
          subValue={totalGainLoss >= 0 ? 'Profit' : 'Loss'}
          colorClass={
            totalGainLoss >= 0 ? 'bg-emerald-500' : 'bg-red-500'
          }
          delay={0.2}
        />

        <MetricCard
          title="Overall Return"
          value={Math.abs(overallReturn)}
          icon={PieChart}
          trend={overallReturn >= 0 ? 'up' : 'down'}
          subValue="ROI"
          suffix="%"
          prefix={overallReturn >= 0 ? '+' : '-'}
          colorClass="bg-violet-500"
          delay={0.3}
        />
      </div>

      {/* ---------- Asset Allocation ---------- */}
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
          <span className="text-slate-400 text-sm">
            Real-time distribution
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              label: 'Stocks',
              percent: stocksPercentage,
              value: totalStocksValue,
              color: 'bg-blue-500',
              text: 'text-blue-400',
            },
            {
              label: 'Bonds',
              percent: bondsPercentage,
              value: totalBondsValue,
              color: 'bg-violet-500',
              text: 'text-violet-400',
            },
            {
              label: 'Cash',
              percent: cashPercentage,
              value: totalCashValue,
              color: 'bg-emerald-500',
              text: 'text-emerald-400',
            },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between mb-2">
                <span className={`text-lg font-medium ${item.text}`}>
                  {item.label}
                </span>
                <span className="text-2xl font-bold text-white">
                  {item.percent.toFixed(1)}%
                </span>
              </div>

              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.percent}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={`h-full ${item.color}`}
                />
              </div>

              <p className="mt-2 text-slate-400 text-sm">
                $
                {item.value.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default PortfolioOverview;
