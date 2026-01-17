'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function TradingInsights() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const insights = [
    {
      title: 'Understanding Candlestick Patterns: A Complete Guide',
      description: 'Master the language of price action with our comprehensive guide to candlestick patterns.',
      date: 'Dec 10, 2024',
      readTime: '8 min read',
      image: '📱',
      gradient: 'from-green-500/30 to-blue-500/30',
    },
    {
      title: 'The Psychology Behind Successful Trading',
      description: 'Trading isn\'t just about charts—it\'s about mastering your emotions and mindset.',
      date: 'Dec 10, 2024',
      readTime: '8 min read',
      image: '₿',
      gradient: 'from-yellow-500/30 to-orange-500/30',
    },
    {
      title: 'Options Trading Strategies Explained',
      description: 'Demystify options trading with clear explanations of calls, puts, and spread strategies.',
      date: 'Dec 10, 2024',
      readTime: '10 min read',
      image: '💻',
      gradient: 'from-purple-500/30 to-pink-500/30',
    },
  ];

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(45deg, transparent 30%, rgba(74, 222, 128, 0.1) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="text-5xl md:text-6xl font-bold text-green-400 mb-4"
          >
            Latest Trading Insights
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            Stay updated with expert analysis and market insights
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                rotateY: 5,
                z: 50
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl overflow-hidden hover:border-green-500 transition-all cursor-pointer group relative"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                animate={{ scale: hoveredIndex === index ? 1.2 : 0.8 }}
              />

              <div className={`relative h-48 bg-gradient-to-br ${insight.gradient} flex items-center justify-center overflow-hidden`}>
                <motion.span
                  animate={{ 
                    scale: hoveredIndex === index ? 1.3 : 1,
                    rotate: hoveredIndex === index ? [0, 10, -10, 0] : 0
                  }}
                  transition={{ duration: 0.5 }}
                  className="text-8xl relative z-10"
                >
                  {insight.image}
                </motion.span>
                
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: 'linear'
                  }}
                />

                {/* Overlay on hover */}
                <motion.div
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </div>

              <div className="p-6 relative z-10">
                <motion.h3
                  whileHover={{ x: 5, color: '#4ade80' }}
                  className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors line-clamp-2"
                >
                  {insight.title}
                </motion.h3>
                <p className="text-gray-400 mb-4 line-clamp-2 group-hover:text-gray-300 transition-colors">
                  {insight.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-1"
                  >
                    📅 {insight.date}
                  </motion.span>
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-1"
                  >
                    ⏱️ {insight.readTime}
                  </motion.span>
                </div>
              </div>

              {/* Read more indicator */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="absolute bottom-6 right-6 text-green-400 font-semibold flex items-center gap-2"
              >
                Read More
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ 
              scale: 1.1,
              boxShadow: '0 0 30px rgba(74, 222, 128, 0.6)',
              y: -3
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg flex items-center gap-3 mx-auto transition-all relative overflow-hidden group"
          >
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
            <span>Read More Insights</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

