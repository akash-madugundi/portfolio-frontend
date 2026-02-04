import { useEffect, useState } from 'react';

const BASE_URL = import.meta.env.VITE_PORTFOLIO_API;

const usePortfolio = () => {
  const [data, setData] = useState({
    stocks: [],
    bonds: [],
    cash: [],
    summary: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);

        const [portfolioRes, summaryRes] = await Promise.all([
          fetch(`${BASE_URL}`),
          fetch(`${BASE_URL}/summary`)
        ]);

        if (!portfolioRes.ok || !summaryRes.ok) {
          throw new Error('Failed to fetch portfolio data');
        }

        const portfolio = await portfolioRes.json();
        const summary = await summaryRes.json();
  console.log(portfolio);


        setData({
          stocks: portfolio.stocks || [],
          bonds: portfolio.bonds || [],
          cash: portfolio.cash || [],
          summary
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);


  return { ...data, loading, error };
};

export default usePortfolio;
