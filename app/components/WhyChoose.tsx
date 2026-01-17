'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

export default function WhyChoose() {
  const features = [
    {
      icon: '📈',
      title: 'Proven Strategies',
      description: 'Learn battle-tested trading strategies used by professional traders',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: '🎓',
      title: 'Expert Instructors',
      description: 'Get mentored by industry veterans with decades of trading experience',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: '👥',
      title: 'Community Support',
      description: 'Join a thriving community of traders and share insights',
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: '📚',
      title: 'Comprehensive Content',
      description: 'Access 100+ hours of premium video content and resources',
      color: 'from-yellow-400 to-yellow-600',
    },
  ];

  return (
    <section id="about-us" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-10 right-10 w-64 h-64 border border-green-500/30 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-10 left-10 w-96 h-96 border border-green-500/20 rounded-full"
        />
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
            Why Choose DigiCore?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            We provide everything you need to become a successful trader
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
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
                scale: 1.05,
                rotateY: 5,
                z: 50
              }}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all cursor-pointer group relative overflow-hidden"
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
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
                  className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300"
                >
                  {feature.icon}
                </motion.div>
                <motion.h3
                  whileHover={{ x: 5 }}
                  className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors"
                >
                  {feature.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0.7 }}
                  whileHover={{ opacity: 1 }}
                  className="text-gray-400 group-hover:text-gray-300 transition-colors"
                >
                  {feature.description}
                </motion.p>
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

