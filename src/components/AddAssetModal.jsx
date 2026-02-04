import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Save, TrendingUp, Landmark, Wallet } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from './ui/use-toast';
import axios from 'axios';
import { cn } from '../lib/utils';

const AddAssetModal = ({ isOpen, onClose, onSuccess }) => {
  const [activeTab, setActiveTab] = useState('stock');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const [stockForm, setStockForm] = useState({ ticker: '', quantity: '', buyPrice: '', date: 'auto' });
  const [bondForm, setBondForm] = useState({ name: '', principal: '', interestRate: '', maturityDate: '' });
  const [cashForm, setCashForm] = useState({ source: '', amount: '' });

  const resetForms = () => {
    setStockForm({ ticker: '', quantity: '', buyPrice: '', date: 'auto' });
    setBondForm({ name: '', principal: '', interestRate: '', maturityDate: '' });
    setCashForm({ source: '', amount: '' });
  };

  const handleSubmit = async (e, type) => {
    e.preventDefault();
    setLoading(true);
    let baseUrl = '';
    let payload = {};

    try {
      if (type === 'stock') {
        baseUrl = import.meta.env.VITE_STOCKS_API;
        payload = {
          ticker: stockForm.ticker.toUpperCase(),
          quantity: parseFloat(stockForm.quantity),
          buyPrice: parseFloat(stockForm.buyPrice),
          date: stockForm.date === 'auto' ? new Date().toISOString() : stockForm.date
        };
      } else if (type === 'bond') {
        baseUrl = import.meta.env.VITE_BONDS_API;
        payload = {
          name: bondForm.name,
          principal: parseFloat(bondForm.principal),
          interestRate: parseFloat(bondForm.interestRate),
          maturityDate: bondForm.maturityDate
        };
      } else {
        baseUrl = import.meta.env.VITE_CASH_API;
        payload = {
          source: cashForm.source,
          amount: parseFloat(cashForm.amount)
        };
      }

      await axios.post(baseUrl, payload);

      toast({
        title: "Success",
        description: "Asset added successfully.",
        className: "bg-emerald-500 border-emerald-600 text-white"
      });

      resetForms();
      onSuccess?.();
      onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to add asset.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-slate-900 rounded-3xl w-full max-w-2xl border border-slate-700 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-800/50 p-6 border-b border-slate-700 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">Add New Asset</h2>
              <p className="text-slate-400 text-sm">Expand your portfolio</p>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 p-2 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex">
            {/* Sidebar Tabs */}
            <div className="w-1/4 bg-slate-950/30 border-r border-slate-700 p-2 space-y-2">
              {[
                { id: 'stock', label: 'Stock', icon: TrendingUp, color: 'text-blue-400' },
                { id: 'bond', label: 'Bond', icon: Landmark, color: 'text-violet-400' },
                { id: 'cash', label: 'Cash', icon: Wallet, color: 'text-emerald-400' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300",
                    activeTab === tab.id 
                      ? "bg-slate-800 shadow-lg border border-slate-700" 
                      : "hover:bg-slate-800/50 text-slate-400"
                  )}
                >
                  <tab.icon className={cn("w-6 h-6 mb-2", activeTab === tab.id ? tab.color : "text-slate-500")} />
                  <span className={cn("text-xs font-semibold", activeTab === tab.id ? "text-white" : "text-slate-500")}>
                    {tab.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Form Area */}
            <div className="w-3/4 p-6 bg-slate-900">
              {activeTab === 'stock' && (
                <form onSubmit={(e) => handleSubmit(e, 'stock')} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Ticker Symbol</label>
                    <input
                      required
                      value={stockForm.ticker}
                      onChange={(e) => setStockForm({...stockForm, ticker: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase"
                      placeholder="e.g. AAPL"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Quantity</label>
                      <input
                        required
                        type="number"
                        step="any"
                        value={stockForm.quantity}
                        onChange={(e) => setStockForm({...stockForm, quantity: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Buy Price</label>
                      <div className="relative">
                        <span className="absolute left-4 top-3.5 text-slate-500">$</span>
                        <input
                          required
                          type="number"
                          step="any"
                          value={stockForm.buyPrice}
                          onChange={(e) => setStockForm({...stockForm, buyPrice: e.target.value})}
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-8 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                          placeholder="0.00"
                        />
                      </div>
                    </div>
                  </div>
                  <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-6 rounded-xl text-lg shadow-lg shadow-blue-900/20">
                    {loading ? 'Adding...' : 'Add Stock'}
                  </Button>
                </form>
              )}

              {activeTab === 'bond' && (
                <form onSubmit={(e) => handleSubmit(e, 'bond')} className="space-y-5">
                   <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Bond Name</label>
                    <input
                      required
                      value={bondForm.name}
                      onChange={(e) => setBondForm({...bondForm, name: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 focus:outline-none"
                      placeholder="e.g. US Treasury 10Y"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Principal</label>
                      <div className="relative">
                        <span className="absolute left-4 top-3.5 text-slate-500">$</span>
                        <input
                          required
                          type="number"
                          step="any"
                          value={bondForm.principal}
                          onChange={(e) => setBondForm({...bondForm, principal: e.target.value})}
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-8 pr-4 py-3 text-white focus:ring-2 focus:ring-violet-500 focus:outline-none"
                          placeholder="0.00"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Interest Rate (%)</label>
                      <input
                        required
                        type="number"
                        step="any"
                        value={bondForm.interestRate}
                        onChange={(e) => setBondForm({...bondForm, interestRate: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 focus:outline-none"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Maturity Date</label>
                      <input
                        required
                        type="date"
                        value={bondForm.maturityDate}
                        onChange={(e) => setBondForm({...bondForm, maturityDate: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 focus:outline-none"
                      />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full bg-violet-600 hover:bg-violet-500 text-white py-6 rounded-xl text-lg shadow-lg shadow-violet-900/20">
                    {loading ? 'Adding...' : 'Add Bond'}
                  </Button>
                </form>
              )}

              {activeTab === 'cash' && (
                <form onSubmit={(e) => handleSubmit(e, 'cash')} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Source Name</label>
                    <input
                      required
                      value={cashForm.source}
                      onChange={(e) => setCashForm({...cashForm, source: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      placeholder="e.g. High Yield Savings"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Amount</label>
                    <div className="relative">
                        <span className="absolute left-4 top-3.5 text-slate-500">$</span>
                        <input
                          required
                          type="number"
                          step="any"
                          value={cashForm.amount}
                          onChange={(e) => setCashForm({...cashForm, amount: e.target.value})}
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-8 pr-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          placeholder="0.00"
                        />
                      </div>
                  </div>
                  <Button type="submit" disabled={loading} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-6 rounded-xl text-lg shadow-lg shadow-emerald-900/20">
                    {loading ? 'Adding...' : 'Add Cash'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AddAssetModal;