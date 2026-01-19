'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function BlogHero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Posts');

  const categories = [
    { name: 'All Posts', count: 20 },
    { name: 'Technical Analysis', count: 8 },
    { name: 'Market Insights', count: 6 },
    { name: 'Trading Strategies', count: 5 },
    { name: 'Risk Management', count: 3 },
    { name: 'Educational', count: 2 },
  ];

  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-green-400 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white inline-block"
              whileHover={{ 
                scale: 1.05,
                textShadow: '0 0 30px rgba(74, 222, 128, 0.8)'
              }}
            >
              Trading Insights & Blog
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12"
          >
            Expert analysis, trading strategies, and market insights from the Exactions &amp; Trade Operations desk.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-8"
          >
            <div className="relative max-w-2xl mx-auto">
              <motion.input
                type="text"
                placeholder="Search article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(74, 222, 128, 0.3)' }}
                className="w-full bg-gray-800/50 border-2 border-green-500/30 rounded-xl px-6 py-4 pl-12 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-all"
              />
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400 text-xl"
              >
                🔍
              </motion.span>
            </div>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.1,
                  y: -3,
                  boxShadow: '0 0 20px rgba(74, 222, 128, 0.5)'
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category.name)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeCategory === category.name
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-800/50 border border-green-500/30 text-gray-300 hover:border-green-500 hover:text-green-400'
                }`}
              >
                {category.name} ({category.count})
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
