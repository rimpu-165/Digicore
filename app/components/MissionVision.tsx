'use client';

import { motion } from 'framer-motion';

export default function MissionVision() {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden"
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1.2 }}
            />

            <div className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
                className="flex items-center gap-3 mb-6"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity
                  }}
                  className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-2xl"
                >
                  🎯
                </motion.div>
                <motion.h2
                  whileHover={{ x: 5, color: '#4ade80' }}
                  className="text-3xl font-bold text-green-400 transition-colors"
                >
                  Our Mission
                </motion.h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-300 text-lg leading-relaxed group-hover:text-gray-200 transition-colors"
              >
                At DigiCore, our mission is to democratize financial education and empower individuals worldwide to master intelligent trading. We combine cutting-edge technology, psychological discipline, and proven strategies to deliver the most advanced trading education available.
              </motion.p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden"
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1.2 }}
            />

            <div className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
                className="flex items-center gap-3 mb-6"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, -180, -360]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity
                  }}
                  className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-2xl"
                >
                  👁️
                </motion.div>
                <motion.h2
                  whileHover={{ x: 5, color: '#4ade80' }}
                  className="text-3xl font-bold text-green-400 transition-colors"
                >
                  Our Vision
                </motion.h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-300 text-lg leading-relaxed group-hover:text-gray-200 transition-colors"
              >
                To become the world's most trusted trading education institute, producing disciplined, profitable, and confident traders. Our vision is a financially educated world where everyone can participate intelligently in global markets.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

