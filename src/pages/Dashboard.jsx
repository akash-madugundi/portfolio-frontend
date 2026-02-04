import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import PortfolioOverview from '../components/PortfolioOverview';
import PortfolioCharts from '../components/PortfolioCharts';
import StocksSection from '../components/StocksSection';
import BondsSection from '../components/BondsSection';
import CashSection from '../components/CashSection';
import AddAssetModal from '../components/AddAssetModal';
import ChatBot from '../components/ChatBot';
import usePortfolioContext from '../hooks/usePortfolioContext';
import { Toaster } from '../components/ui/toaster';

const Dashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const portfolioContext = usePortfolioContext();

  const handleSuccess = () => {
    // Refetching logic is handled by individual hooks (useStocks, etc) via polling
    // but we can trigger a manual refresh if we lifted refetch state up, 
    // or just let the auto-refresh cycle handle it for now.
    // For immediate feedback, reload is simplest but hard refresh is jarring.
    // Ideally hooks should expose refetch.
    // Since hooks are auto-polling, we can wait or just reload.
    window.location.reload(); 
  };

  return (
    <>
      <Helmet>
        <title>Portfolio Dashboard | Premium Finance</title>
        <meta name="description" content="AI-powered portfolio management dashboard with real-time analytics." />
      </Helmet>

      <div className="min-h-screen bg-slate-950 bg-grid-slate-900/[0.04] relative">
        {/* Ambient Background Effects */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative container mx-auto px-4 py-8 max-w-7xl">
          <PortfolioOverview />
          
          <PortfolioCharts />

          <div className="space-y-8 py-8">
            <StocksSection />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <BondsSection />
              <CashSection />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="fixed bottom-8 left-8 bg-white text-slate-900 rounded-full p-4 shadow-2xl shadow-white/10 transition-all z-40 hover:bg-slate-200"
          >
            <Plus className="w-6 h-6" />
          </motion.button>

          <AddAssetModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSuccess={handleSuccess}
          />
          
          <ChatBot portfolioContext={portfolioContext} />

          <Toaster />
        </div>
      </div>
    </>
  );
};

export default Dashboard;