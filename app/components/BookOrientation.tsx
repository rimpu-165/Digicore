'use client';

import { motion } from 'framer-motion';

export default function BookOrientation() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all group relative overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
        initial={{ scale: 0.8 }}
        whileHover={{ scale: 1.2 }}
      />
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
          Book a Free Orientation
        </h3>
        <p className="text-gray-300 mb-4">
          Schedule a 1-on-1 session with our experts to learn more.
        </p>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all"
        >
          Schedule Now
        </motion.button>
      </div>
    </motion.div>
  );
}

