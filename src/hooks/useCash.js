import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const useCash = () => {
  const [cashEntries, setCashEntries] = useState([]);
  const [totalCash, setTotalCash] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCashData = useCallback(async () => {
    try {
      setError(null);
      const baseUrl = import.meta.env.VITE_CASH_API;
      
      const [totalResponse, entriesResponse] = await Promise.all([
        axios.get(`${baseUrl}/total`),
        axios.get(baseUrl)
      ]);

      setTotalCash(totalResponse.data?.totalCash || 0);
      setCashEntries(entriesResponse.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to fetch cash data');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCashData();
    const interval = setInterval(fetchCashData, 30000);
    return () => clearInterval(interval);
  }, [fetchCashData]);

  return { cashEntries, totalCash, loading, error, refetch: fetchCashData };
};

export default useCash;