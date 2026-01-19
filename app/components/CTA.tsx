'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

// Generate random values outside component to avoid render issues
const generateParticleAnimations = () => {
  return Array.from({ length: 10 }, () => ({
    x: Math.random() * 100 - 50,
    y: Math.random() * 100 - 50,
  }));
};

const particleAnimations = generateParticleAnimations();

export default function CTA() {

  return (
    <section className="py-20 bg-gradient-to-r from-green-600/20 via-green-500/20 to-green-600/20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1],
              x: [0, particleAnimations[i].x],
              y: [0, particleAnimations[i].y],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            className="absolute w-32 h-32 bg-green-500 rounded-full blur-3xl"
            style={{
              left: `${(i * 10) % 100}%`,
              top: `${(i * 15) % 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Ready to grow with Evercrest Commercial Brokers?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Join teams that rely on Evercrest Commercial Brokers for disciplined execution, transparent reporting, and reliable support.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ 
                scale: 1.1,
                boxShadow: '0 0 40px rgba(74, 222, 128, 0.7)',
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-xl font-bold text-lg flex items-center gap-3 transition-all relative overflow-hidden group"
            >
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-2xl"
              >
                →
              </motion.span>
              <span>Enroll Today</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
            <Link href="/courses">
              <motion.button
                whileHover={{ 
                  scale: 1.1,
                  borderColor: '#4ade80',
                  backgroundColor: 'rgba(74, 222, 128, 0.15)',
                  y: -3
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-green-500 text-green-500 hover:bg-green-500/10 px-10 py-5 rounded-xl font-bold text-lg transition-all relative overflow-hidden"
              >
                <motion.span
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  View All Courses
                </motion.span>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

