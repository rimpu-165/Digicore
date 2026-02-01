'use client';

import { motion } from 'framer-motion';

export default function QuickSupport() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="bg-gray-800/50 border border-blue-500/30 rounded-2xl p-6 hover:border-blue-500 transition-all group relative overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 blur-xl transition-all duration-500"
        initial={{ scale: 0.8 }}
        whileHover={{ scale: 1.2 }}
      />
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
          Quick Support
        </h3>
        <p className="text-gray-300 mb-4">
          Need immediate help? Contact us directly on WhatsApp.
        </p>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
        >
          <span>💬</span>
          Chat on WhatsApp
        </motion.button>
      </div>
    </motion.div>
  );
}

