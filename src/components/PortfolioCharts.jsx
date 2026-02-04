import React from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { BarChart3, PieChart as PieIcon } from 'lucide-react';
import useStocks from '../hooks/useStocks';
import useBonds from '../hooks/useBonds';
import useCash from '../hooks/useCash';

/* ---------- Custom Tooltip ---------- */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value;

    return (
      <div className="bg-slate-900/95 border border-slate-700 p-3 rounded-lg shadow-xl backdrop-blur-md">
        <p className="text-slate-300 text-sm font-medium mb-1">{label}</p>
        <p className="text-white text-lg font-bold">
          {typeof value === 'number'
            ? payload[0].dataKey === 'return'
              ? `${value.toFixed(2)}%`
              : `$${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
            : value}
        </p>
      </div>
    );
  }
  return null;
};

const PortfolioCharts = () => {
  const { stocks, loading: stocksLoading } = useStocks();
  const { bonds, loading: bondsLoading } = useBonds();
  const { totalCash, loading: cashLoading } = useCash();

  const loading = stocksLoading || bondsLoading || cashLoading;

  /* ---------- Asset Allocation (backend values only) ---------- */
  const totalStocksValue = stocks.reduce(
    (sum, s) => sum + (s.currentValue || 0),
    0
  );

  const totalBondsValue = bonds.reduce(
    (sum, b) => sum + (b.currentValue || 0),
    0
  );

  const allocationData = [
    { name: 'Stocks', value: totalStocksValue, color: '#3B82F6' }, // Blue
    { name: 'Bonds', value: totalBondsValue, color: '#8B5CF6' },  // Violet
    { name: 'Cash', value: totalCash, color: '#10B981' },         // Emerald
  ];

  /* ---------- Performance Data (use backend returnPercent) ---------- */
  const avgStockReturn =
    stocks.length > 0
      ? stocks.reduce((sum, s) => sum + (s.returnPercent || 0), 0) /
        stocks.length
      : 0;

  const avgBondReturn =
    bonds.length > 0
      ? bonds.reduce((sum, b) => sum + (b.interestRate || 0), 0) /
        bonds.length
      : 0;

  const performanceData = [
    { name: 'Stocks', return: avgStockReturn, fill: '#3B82F6' },
    { name: 'Bonds', return: avgBondReturn, fill: '#8B5CF6' }
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-12">
        <div className="glass-card rounded-2xl p-6 h-96 animate-pulse" />
        <div className="glass-card rounded-2xl p-6 h-96 animate-pulse" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ---------- Asset Allocation Pie ---------- */}
        <div className="glass-card rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-indigo-500/10">
              <PieIcon className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Asset Allocation</h3>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  stroke="none"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => (
                    <span className="text-slate-300 ml-2">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ---------- Performance Bar Chart ---------- */}
        <div className="glass-card rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-teal-500/10">
              <BarChart3 className="w-6 h-6 text-teal-400" />
            </div>
            <h3 className="text-xl font-bold text-white">
              Return on Investment (%)
            </h3>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={performanceData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#334155"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8' }}
                  dy={10}
                />
                <YAxis
                  stroke="#94a3b8"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8' }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#1e293b' }} />
                <Bar
                  dataKey="return"
                  radius={[6, 6, 0, 0]}
                  barSize={60}
                  animationDuration={1500}
                >
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCharts;
