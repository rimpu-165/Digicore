'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function InstructorsSection() {
  const instructors = [
    {
      name: 'Ravikant Modi',
      title: 'Company Chief',
      description:
        'Sets the mandate for disciplined execution and transparent reporting. Keeps strategy aligned with risk controls so every plan is executed exactly as designed.',
      expertise: 'Leadership · Strategy Oversight · Risk Governance',
      image: '/Ravikant.png',
      gradient: 'from-green-400 to-blue-500',
    },
    {
      name: 'Rakesh Panchal',
      title: 'Company Chief',
      description:
        'Drives trade operations and precision execution. Focuses on tight slippage, clean routing, and instant clarity on every order through the desk.',
      expertise: 'Execution Discipline · Operational Accuracy',
      image: '/Rakeshpanchal.png',
      gradient: 'from-purple-400 to-pink-500',
    },
    {
      name: 'Evercrest Commercial Brokers',
      title: 'Institutional Liaison',
      description:
        'Partners with Exactions & Trade Operations for client desks. Ensures proactive updates, clean reporting, and smooth escalations as an extension of your internal team.',
      expertise: 'Client Desk Coverage · Reporting · Escalation Control',
      avatar: '🤝',
      gradient: 'from-yellow-400 to-orange-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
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
            Meet Our Leadership Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            Execution, trade operations, and client partnership led by our chiefs
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.name}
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
                scale: 1.02,
                rotateY: 5,
                z: 50
              }}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all group relative overflow-hidden"
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${instructor.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              />

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.2 }}
              />

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <motion.div
                    whileHover={{ 
                      scale: 1.2,
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ duration: 0.5 }}
                    className={`w-20 h-20 bg-gradient-to-br ${instructor.gradient} rounded-full flex items-center justify-center text-4xl relative overflow-hidden shadow-lg flex-shrink-0 p-0.5`}
                  >
                    <motion.div
                      animate={{ 
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        delay: index * 0.3
                      }}
                      className="absolute inset-0 bg-white/20 rounded-full"
                    />
                    {instructor.image ? (
                      <Image
                        src={instructor.image}
                        alt={instructor.name}
                        width={76}
                        height={76}
                        className="relative z-10 w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="relative z-10">{instructor.avatar}</span>
                    )}
                  </motion.div>
                  <div className="flex-1">
                    <motion.h3
                      whileHover={{ x: 5, color: '#4ade80' }}
                      className="text-white font-bold text-xl mb-1 transition-colors"
                    >
                      {instructor.name}
                    </motion.h3>
                    <p className="text-green-400 text-sm font-semibold mb-2">
                      {instructor.title}
                    </p>
                  </div>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  whileHover={{ x: 5 }}
                  className="text-gray-300 mb-4 leading-relaxed group-hover:text-gray-200 transition-colors"
                >
                  {instructor.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.5 }}
                  className="flex items-center gap-2 text-green-400 text-sm"
                >
                  <motion.span
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 15, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  >
                    ✓
                  </motion.span>
                  <span className="font-semibold">{instructor.expertise}</span>
                </motion.div>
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

