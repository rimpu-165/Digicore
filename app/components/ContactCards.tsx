'use client';

import { motion } from 'framer-motion';

export default function ContactCards() {
  const contactMethods = [
    {
      icon: '📧',
      title: 'Email Us',
      detail: 'Evercrestcommercialbrokers@gmail.com',
      note: 'We reply within 24 hours',
      gradient: 'from-green-400 to-emerald-500',
    },
    {
      icon: '📞',
      title: 'Call Us',
      detail: '+91 77778 00486',
      note: 'Mon - Sat, 10 AM - 6 PM IST',
      gradient: 'from-blue-400 to-cyan-500',
    },
    {
      icon: '📍',
      title: 'Visit Us',
      detail: 'Evercrest Commercial Brokers',
      note: 'Telegram: @EvercrestCommercialbrokers',
      gradient: 'from-purple-400 to-pink-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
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
                scale: 1.05,
                rotateY: 5,
                z: 50
              }}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden text-center"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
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
                  className="text-6xl mb-4"
                >
                  {method.icon}
                </motion.div>
                <motion.h3
                  whileHover={{ scale: 1.1, color: '#4ade80' }}
                  className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors"
                >
                  {method.title}
                </motion.h3>
                <p className="text-green-400 mb-2 font-semibold">{method.detail}</p>
                <p className="text-gray-400 text-sm">{method.note}</p>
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
