import useStocks from './useStocks';
import useBonds from './useBonds';
import useCash from './useCash';
import { useMemo } from 'react';

const usePortfolioContext = () => {
  const { stocks, stocksProfit } = useStocks();
  const { bonds } = useBonds();
  const { totalCash } = useCash();

  return useMemo(() => {
    // Calculate Values
    const stocksValue = stocks.reduce((sum, s) => sum + (s.currentPrice || 0) * (s.quantity || 0), 0);
    const bondsValue = bonds.reduce((sum, b) => {
      const p = b.principal || 0;
      const r = b.interestRate || 0;
      return sum + p + (p * (r/100));
    }, 0);
    
    const totalValue = stocksValue + bondsValue + totalCash;
    const totalGainLoss = stocksProfit?.totalProfit || 0;

    // Get Top Holdings
    const topHoldings = stocks
      .map(s => ({
        ticker: s.ticker,
        value: (s.currentPrice || 0) * (s.quantity || 0),
        return: ((s.currentPrice - s.buyPrice) / s.buyPrice) * 100
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 3);

    return {
      totalValue: totalValue.toFixed(2),
      stocksValue: stocksValue.toFixed(2),
      bondsValue: bondsValue.toFixed(2),
      cashValue: totalCash.toFixed(2),
      stocksPercentage: totalValue ? ((stocksValue / totalValue) * 100).toFixed(1) : 0,
      bondsPercentage: totalValue ? ((bondsValue / totalValue) * 100).toFixed(1) : 0,
      cashPercentage: totalValue ? ((totalCash / totalValue) * 100).toFixed(1) : 0,
      totalGainLoss: totalGainLoss.toFixed(2),
      topHoldings
    };
  }, [stocks, bonds, totalCash, stocksProfit]);
};

export default usePortfolioContext;