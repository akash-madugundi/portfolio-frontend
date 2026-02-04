import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const useBonds = () => {
  const [bonds, setBonds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBondsData = useCallback(async () => {
    try {
      setError(null);
      const baseUrl = import.meta.env.VITE_BONDS_API;
      
      const response = await axios.get(baseUrl);
      setBonds(response.data || []);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to fetch bonds data');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBondsData();
    const interval = setInterval(fetchBondsData, 30000);
    return () => clearInterval(interval);
  }, [fetchBondsData]);

  return { bonds, loading, error, refetch: fetchBondsData };
};

export default useBonds;