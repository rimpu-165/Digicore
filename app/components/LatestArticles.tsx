'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function LatestArticles() {
  const [showMore, setShowMore] = useState(false);

  const articles = [
    {
      category: 'Educational',
      title: 'The Psychology Behind Successful Trading: Mastering Your Mind',
      description: 'Trading isn\'t just about charts and indicators—it\'s about mastering your emotions. Discover the psychological frameworks that will upgrade your trading...',
      author: 'Sarah Mitchell',
      date: '12/10/2024',
      image: '₿',
      gradient: 'from-yellow-500/20 to-orange-500/20',
    },
    {
      category: 'Trading Strategies',
      title: 'Options Trading Strategies: Calls, Puts, and Spreads Explained',
      description: 'Demystify options trading with clear explanations of calls, puts, and various spread strategies. Learn when and how to use each strategy for maximum...',
      author: 'Michael Chen',
      date: '12/10/2024',
      image: '💻',
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      category: 'Risk Management',
      title: 'Risk Management 101: Protecting Your Trading Capital',
      description: 'Learn essential risk management techniques that will help you preserve capital and trade with confidence. From setting stop-loss orders to...',
      author: 'Emily Rodriguez',
      date: '12/09/2024',
      image: '📊',
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      category: 'Market Insights',
      title: 'Market Analysis: Current Trends and Future Outlook',
      description: 'Stay ahead of the curve with our latest market analysis. Cover trends, sector performance, and what to watch for in the coming months...',
      author: 'David Kim',
      date: '12/09/2024',
      image: '₿',
      gradient: 'from-green-500/20 to-emerald-500/20',
    },
    {
      category: 'Technical Analysis',
      title: 'Support and Resistance: The Foundation of Technical Analysis',
      description: 'Master the concepts of support and resistance levels. Learn how to identify these crucial price levels and use them in your trading decisions...',
      author: 'Lisa Wang',
      date: '12/08/2024',
      image: '📈',
      gradient: 'from-indigo-500/20 to-purple-500/20',
    },
    {
      category: 'Educational',
      title: 'Building a Winning Trading Plan: Step-by-Step Guide',
      description: 'A comprehensive guide to creating a trading plan that works. From goal setting to strategy selection, learn what many successful traders...',
      author: 'James Taylor',
      date: '12/08/2024',
      image: '📚',
      gradient: 'from-teal-500/20 to-green-500/20',
    },
  ];

  const displayedArticles = showMore ? articles : articles.slice(0, 6);

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="container mx-auto px-4">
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
            Latest Articles
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedArticles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                rotateY: 5,
                z: 50
              }}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl overflow-hidden hover:border-green-500 transition-all cursor-pointer group relative"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.2 }}
              />

              {/* Image */}
              <div className={`relative h-48 bg-gradient-to-br ${article.gradient} flex items-center justify-center overflow-hidden`}>
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                  className="text-8xl"
                >
                  {article.image}
                </motion.div>
                <motion.div
                  className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold"
                  animate={{ 
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                >
                  {article.category}
                </motion.div>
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
              </div>

              {/* Content */}
              <div className="p-6 relative z-10">
                <motion.h3
                  whileHover={{ x: 5, color: '#4ade80' }}
                  className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors line-clamp-2"
                >
                  {article.title}
                </motion.h3>
                <p className="text-gray-400 mb-4 line-clamp-2 group-hover:text-gray-300 transition-colors">
                  {article.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{article.author}</span>
                  <span>{article.date}</span>
                </div>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-green-400 font-semibold flex items-center gap-2 group-hover:text-green-300 transition-colors"
                >
                  Read More
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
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
            onClick={() => setShowMore(!showMore)}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all relative overflow-hidden group"
          >
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {showMore ? 'Show Less' : 'Load More Articles'} →
            </motion.span>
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
