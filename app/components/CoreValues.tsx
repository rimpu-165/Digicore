'use client';

import { motion } from 'framer-motion';

export default function CoreValues() {
  const values = [
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We maintain the highest standards in trading education and support.',
      gradient: 'from-green-400 to-emerald-500',
    },
    {
      icon: '👥',
      title: 'Community',
      description: 'Building a supportive network of traders helping each other succeed.',
      gradient: 'from-blue-400 to-cyan-500',
    },
    {
      icon: '📈',
      title: 'Results-Driven',
      description: 'Focused on practical strategies that deliver real trading results.',
      gradient: 'from-purple-400 to-pink-500',
    },
    {
      icon: '🛡️',
      title: 'Integrity',
      description: 'Honest, transparent, and ethical in all our educational practices.',
      gradient: 'from-yellow-400 to-orange-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(74, 222, 128, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(74, 222, 128, 0.3) 0%, transparent 50%)',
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
            Our Core Values
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            The principles that guide everything we do
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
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
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all cursor-pointer group relative overflow-hidden text-center"
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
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
                  {value.icon}
                </motion.div>
                <motion.h3
                  whileHover={{ scale: 1.1, color: '#4ade80' }}
                  className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors"
                >
                  {value.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0.7 }}
                  whileHover={{ opacity: 1 }}
                  className="text-gray-400 group-hover:text-gray-300 transition-colors"
                >
                  {value.description}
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

