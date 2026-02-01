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
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-blue-600/20 via-purple-500/20 to-blue-600/20 relative overflow-hidden">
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
            className="absolute w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-blue-500 rounded-full blur-3xl"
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
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 px-4"
          >
            Ready to grow with Evercrest Commercial Brokers?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto px-4"
          >
            Join teams that rely on Evercrest Commercial Brokers for disciplined execution, transparent reporting, and reliable support.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ 
                scale: 1.1,
                boxShadow: '0 0 40px rgba(59, 130, 246, 0.7)',
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 sm:px-8 md:px-10 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 transition-all relative overflow-hidden group w-full sm:w-auto"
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
                  borderColor: '#3b82f6',
                  backgroundColor: 'rgba(59, 130, 246, 0.15)',
                  y: -3
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-blue-500 text-blue-500 hover:bg-blue-500/10 px-6 sm:px-8 md:px-10 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg transition-all relative overflow-hidden w-full sm:w-auto"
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

