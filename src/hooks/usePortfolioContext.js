import { useMemo } from 'react';
import usePortfolio from './usePortfolio';

const usePortfolioContext = () => {
  const { stocks, bonds, cash, summary } = usePortfolio();

  return useMemo(() => {
    const stocksValue = stocks.reduce(
      (sum, s) => sum + (s.currentValue || 0),
      0
    );

    const bondsValue = bonds.reduce(
      (sum, b) => sum + (b.currentValue || 0),
      0
    );

    const cashValue = cash.reduce(
      (sum, c) => sum + (c.amount || 0),
      0
    );

    const totalValue = summary?.currentValue || 0;

    const topHoldings = stocks
      .map(s => ({
        ticker: s.ticker,
        value: s.currentValue || 0
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 3);

    return {
      totalValue: totalValue.toFixed(2),
      stocksValue: stocksValue.toFixed(2),
      bondsValue: bondsValue.toFixed(2),
      cashValue: cashValue.toFixed(2),

      stocksPercentage: totalValue ? ((stocksValue / totalValue) * 100).toFixed(1) : 0,
      bondsPercentage: totalValue ? ((bondsValue / totalValue) * 100).toFixed(1) : 0,
      cashPercentage: totalValue ? ((cashValue / totalValue) * 100).toFixed(1) : 0,

      totalGainLoss: summary?.profitLoss?.toFixed(2) || '0.00',
      returnPercent: summary?.returnPercent?.toFixed(2) || '0.00',

      topHoldings
    };
  }, [stocks, bonds, cash, summary]);
};

export default usePortfolioContext;
