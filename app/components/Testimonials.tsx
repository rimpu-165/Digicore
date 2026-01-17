'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Testimonials() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Full Time Trader',
      rating: 5,
      text: 'DigiCore transformed my trading career. The strategies taught here are practical and profitable. I went from a complete beginner to consistently profitable in just 6 months.',
      avatar: '👨‍💼',
      gradient: 'from-green-400 to-blue-500',
    },
    {
      name: 'Priya Sharma',
      role: 'Investment Analyst',
      rating: 5,
      text: 'The best investment education platform out there. The technical analysis course alone is worth 10x the price. Highly recommended for serious traders.',
      avatar: '👩‍💼',
      gradient: 'from-purple-400 to-pink-500',
    },
    {
      name: 'Ankit Patel',
      role: 'Options Trader',
      rating: 5,
      text: 'I have tried multiple courses, but DigiCore stands out. The instructors genuinely care about your success and the community is incredibly supportive.',
      avatar: '👨‍💻',
      gradient: 'from-yellow-400 to-orange-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 left-20 w-32 h-32 border-2 border-green-500 rounded-full"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-40 h-40 border-2 border-green-500 rounded-full"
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
            What Our Students Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            Real results from real traders
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50, rotateX: -20 }}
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
                scale: 1.03,
                rotateY: 5,
                z: 50
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all relative overflow-hidden group"
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              />

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                animate={{ scale: hoveredIndex === index ? 1.2 : 0.8 }}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    whileHover={{ 
                      scale: 1.2,
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ duration: 0.5 }}
                    className={`w-20 h-20 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-4xl relative overflow-hidden shadow-lg`}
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
                    <span className="relative z-10">{testimonial.avatar}</span>
                  </motion.div>
                  <div>
                    <motion.h4
                      whileHover={{ x: 5, color: '#4ade80' }}
                      className="text-white font-bold text-lg transition-colors"
                    >
                      {testimonial.name}
                    </motion.h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <motion.div
                  className="flex gap-1 mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: index * 0.2 + 0.4 + i * 0.1,
                        type: 'spring'
                      }}
                      animate={{ 
                        scale: hoveredIndex === index ? [1, 1.3, 1] : 1,
                        rotate: hoveredIndex === index ? [0, 15, -15, 0] : 0
                      }}
                      transition={{ duration: 0.5 }}
                      className="text-green-400 text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.6 }}
                  whileHover={{ x: 5 }}
                  className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors"
                >
                  "{testimonial.text}"
                </motion.p>
              </div>

              {/* Quote marks decoration */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="absolute top-4 right-4 text-6xl text-green-500/20 font-serif"
              >
                "
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

