import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const useStocks = () => {
  const [stocks, setStocks] = useState([]);
  const [stocksProfit, setStocksProfit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStocksData = useCallback(async () => {
    try {
      setError(null);

      const baseUrl = import.meta.env.VITE_STOCKS_API;

      const [priceResponse, profitResponse] = await Promise.all([
        axios.get(`${baseUrl}/currprice`),
        axios.get(`${baseUrl}/profit`)
      ]);

      const prices = priceResponse.data || [];
      const profits = profitResponse.data || [];

      // 🔥 Merge by ticker (or id)
      const mergedStocks = prices.map(priceItem => {
        const profitItem = profits.find(p => p.ticker === priceItem.ticker);

        return {
          ...priceItem,
          buyPrice: profitItem?.buyPrice ?? 0,
          investedAmount: profitItem?.investedAmount ?? 0,
          profitLoss: profitItem?.profitLoss ?? 0,
          returnPercent: profitItem?.returnPercent ?? 0
        };
      });

      setStocks(mergedStocks);
      setStocksProfit(profits);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to fetch stocks data');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStocksData();
    const interval = setInterval(fetchStocksData, 30000);
    return () => clearInterval(interval);
  }, [fetchStocksData]);

  return { stocks, stocksProfit, loading, error, refetch: fetchStocksData };
};

export default useStocks;