'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export default function Testimonials() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const testimonials = [
    {
      name: 'Ravikant Modi',
      role: 'Company Chief',
      rating: 5,
      text: 'Our mandate is simple: every plan is executed exactly as designed. Evercrest Commercial Brokers keeps reporting crisp, risks controlled, and the desk calm even on volatile days.',
      image: '/Ravikant.png',
      gradient: 'from-green-400 to-blue-500',
    },
    {
      name: 'Rakesh Panchal',
      role: 'Company Chief',
      rating: 5,
      text: 'Execution discipline is everything. With Evercrest Commercial Brokers we get precise fills, tighter slippage, and instant clarity on every order routed through the desk.',
      image: '/Rakeshpanchal.png',
      gradient: 'from-purple-400 to-pink-500',
    },
    {
      name: 'Client Desk Partner',
      role: 'Institutional Liaison',
      rating: 5,
      text: 'Reporting is clean, updates are proactive, and escalations are rare because the process is designed right. It feels like an extension of our internal team.',
      avatar: '🤝',
      gradient: 'from-yellow-400 to-orange-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 left-20 w-32 h-32 border-2 border-green-500 rounded-full"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-40 h-40 border-2 border-green-500 rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
            What Our Chiefs Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            Insights from our leadership team
          </motion.p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50, rotateX: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100,
              }}
              whileHover={{
                y: -15,
                scale: 1.03,
                rotateY: 5,
                z: 50,
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all relative overflow-hidden group"
            >
              {/* Glow */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                animate={{ scale: hoveredIndex === index ? 1.2 : 0.8 }}
              />

              <div className="relative z-10">
                {/* Avatar / Chief Photos */}
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: [0, 6, -6, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`w-20 h-20 rounded-full p-0.5 bg-gradient-to-br ${testimonial.gradient} shadow-lg flex items-center justify-center`}
                  >
                    {testimonial.image ? (
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl flex items-center justify-center w-full h-full rounded-full bg-gray-900/80">
                        {testimonial.avatar}
                      </span>
                    )}
                  </motion.div>

                  <div>
                    <h4 className="text-white font-bold text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      animate={{
                        scale: hoveredIndex === index ? [1, 1.12, 1] : 1,
                        rotate: hoveredIndex === index ? [0, 10, 0] : 0,
                      }}
                      transition={{
                        delay: index * 0.2 + 0.4 + i * 0.1,
                        duration: 0.4,
                        ease: 'easeInOut',
                      }}
                      className="text-green-400 text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>

                {/* Text */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.6 }}
                  whileHover={{ x: 5 }}
                  className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors"
                >
                  &quot;{testimonial.text}&quot;
                </motion.p>
              </div>

              {/* Quote icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="absolute top-4 right-4 text-6xl text-green-500/20 font-serif"
              >
                &quot;
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
