'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function FreeResources() {
  const [downloadingIndex, setDownloadingIndex] = useState<number | null>(null);

  const resources = [
    {
      title: 'Stock Market Basics eBook',
      description: 'Complete guide for beginners',
      downloads: '100+',
      icon: '📖',
      gradient: 'from-green-400 to-emerald-500',
    },
    {
      title: 'Technical Indicators Cheat Sheet',
      description: 'Quick reference for traders',
      downloads: '200+',
      icon: '📊',
      gradient: 'from-blue-400 to-cyan-500',
    },
    {
      title: 'Risk Management Calculator',
      description: 'Essential tool for position sizing',
      downloads: '300+',
      icon: '🧮',
      gradient: 'from-purple-400 to-pink-500',
    },
  ];

  const handleDownload = (index: number) => {
    setDownloadingIndex(index);
    setTimeout(() => setDownloadingIndex(null), 2000);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            className="absolute w-2 h-2 bg-green-400 rounded-full"
            style={{
              left: `${(i * 7) % 100}%`,
              top: `${(i * 11) % 100}%`,
            }}
          />
        ))}
      </div>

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
            Free Resources
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            Start learning today with our complimentary materials
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                rotateY: 5,
                z: 50
              }}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all group relative overflow-hidden"
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${resource.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              />

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.2 }}
              />

              <div className="relative z-10">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                  className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block"
                >
                  {resource.icon}
                </motion.div>
                <motion.h3
                  whileHover={{ x: 5, color: '#4ade80' }}
                  className="text-2xl font-bold text-white mb-2 transition-colors"
                >
                  {resource.title}
                </motion.h3>
                <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors">
                  {resource.description}
                </p>
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                  className="text-green-400 text-sm mb-4 font-semibold"
                >
                  ⬇️ {resource.downloads} downloads
                </motion.div>
                <motion.button
                  onClick={() => handleDownload(index)}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 0 25px rgba(74, 222, 128, 0.5)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  disabled={downloadingIndex === index}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all relative overflow-hidden group/btn disabled:opacity-50"
                >
                  <AnimatePresence mode="wait">
                    {downloadingIndex === index ? (
                      <motion.span
                        key="downloading"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          ⬇️
                        </motion.span>
                        Downloading...
                      </motion.span>
                    ) : (
                      <motion.span
                        key="download"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <motion.span
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          ⬇️
                        </motion.span>
                        Download Free
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.button>
              </div>

              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                initial={{ x: '-100%', skewX: -20 }}
                whileHover={{ x: '200%' }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

