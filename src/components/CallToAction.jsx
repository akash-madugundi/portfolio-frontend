import React from 'react';
import { motion } from 'framer-motion';

const CallToAction = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="w-full"
    >
      <h1 className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400 mb-2'>
        Visualize your wealth
      </h1>
      <p className="text-slate-400 text-sm">Create, track, and optimize your portfolio.</p>
    </motion.div>
  );
};

export default CallToAction;