'use client';

import { motion } from 'framer-motion';

export default function StatisticsSection() {
  const stats = [
    { value: '10,000+', label: 'Active Students', icon: '👥' },
    { value: '95%', label: 'Success Rate', icon: '📈' },
    { value: '50+', label: 'Countries Reached', icon: '🌍' },
    { value: '4.9/5', label: 'Average Rating', icon: '⭐' },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.1, 
                y: -10,
                rotateY: 5,
                z: 50
              }}
              className="bg-gray-800/50 border border-blue-500/30 rounded-2xl p-4 sm:p-6 md:p-8 text-center hover:border-blue-500 transition-all cursor-pointer group relative overflow-hidden"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.2 }}
              />

              <div className="relative z-10">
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
                  className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4"
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-400 mb-2 sm:mb-3 group-hover:text-blue-300 transition-colors"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-sm sm:text-base md:text-lg group-hover:text-gray-300 transition-colors font-semibold">
                  {stat.label}
                </div>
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

