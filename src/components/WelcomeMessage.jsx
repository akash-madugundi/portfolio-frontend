import React from 'react';
import { motion } from 'framer-motion';

const WelcomeMessage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="text-center"
    >
      <p className="text-sm font-medium text-slate-400 bg-slate-900/50 px-4 py-2 rounded-full inline-block border border-slate-800">
        Start typing to build your financial future.
      </p>
    </motion.div>
  );
};

export default WelcomeMessage;