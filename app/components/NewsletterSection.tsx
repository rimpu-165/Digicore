'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-green-600/20 via-green-500/20 to-green-600/20 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden max-w-4xl mx-auto"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1.2 }}
          />

          <div className="relative z-10 text-center">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="text-4xl font-bold text-green-400 mb-4"
            >
              Stay Updated with Trading Insights
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-300 mb-8 text-lg"
            >
              Get the latest trading articles, market analysis, and educational content delivered to your inbox.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <motion.input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(74, 222, 128, 0.3)' }}
                className="flex-1 bg-gray-800/50 border-2 border-green-500/30 rounded-xl px-6 py-4 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-all"
              />
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 25px rgba(74, 222, 128, 0.5)'
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold transition-all relative overflow-hidden"
              >
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  Subscribe →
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
        </motion.div>
      </div>
    </section>
  );
}
