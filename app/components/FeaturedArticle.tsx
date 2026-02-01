'use client';

import { motion } from 'framer-motion';

export default function FeaturedArticle() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="bg-gray-800/50 border border-blue-500/30 rounded-2xl overflow-hidden hover:border-blue-500 transition-all group relative"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 blur-xl transition-all duration-500"
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1.2 }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 relative z-10">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="relative h-64 lg:h-full bg-gradient-to-br from-blue-500/20 to-blue-500/20 rounded-xl overflow-hidden"
            >
              <div className="absolute inset-0 flex items-center justify-center text-9xl">
                📱
              </div>
              <motion.div
                className="absolute top-4 left-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold"
                animate={{ 
                  scale: [1, 1.1, 1],
                  boxShadow: ['0 0 0px rgba(59, 130, 246, 0)', '0 0 20px rgba(59, 130, 246, 0.8)', '0 0 0px rgba(59, 130, 246, 0)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Featured
              </motion.div>
            </motion.div>

            {/* Content */}
            <div className="flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-4"
              >
                <span className="inline-block bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  Technical Analysis
                </span>
                <motion.h2
                  whileHover={{ x: 5, color: '#3b82f6' }}
                  className="text-3xl md:text-4xl font-bold text-white mb-4 transition-colors"
                >
                  Understanding Candlestick Patterns: A Complete Guide for Traders
                </motion.h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Master the language of price action with our comprehensive guide to candlestick patterns. Learn to identify bullish and bearish signals that professional traders use daily.
                </p>
                <div className="flex items-center gap-4 text-gray-400 mb-6">
                  <span>By: Jason Peterson</span>
                  <span>•</span>
                  <span>12/10/2024</span>
                  <span>•</span>
                  <span>8 min read</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Candlesticks', 'Technical Analysis', 'Price Action'].map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      whileHover={{ scale: 1.1, backgroundColor: '#3b82f6' }}
                      className="bg-gray-700/50 text-gray-300 px-4 py-2 rounded-full text-sm hover:bg-blue-500 hover:text-white transition-colors cursor-pointer"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 0 25px rgba(59, 130, 246, 0.5)',
                    x: 5
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all w-fit"
                >
                  Read More
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
