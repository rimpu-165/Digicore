'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function PopularCourses() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const courses = [
    {
      title: 'ECB Ops Desk Suite',
      discount: '37% OFF',
      level: 'Intermediate to Advanced',
      rating: 4.8,
      reviews: 1200,
      description: 'Operations playbook, routing discipline, and live desk checklists to keep every trade compliant and on-plan.',
      features: ['Lifetime Access', 'Desk Templates'],
      price: 29999,
      originalPrice: 47000,
      image: '💻',
      gradient: 'from-blue-500/30 to-purple-500/30',
    },
    {
      title: 'Technical Analysis Pro',
      discount: '45% OFF',
      level: 'Intermediate',
      rating: 4.8,
      reviews: 1200,
      description: 'Master chart patterns, indicators, and technical analysis tools used by professional traders.',
      features: ['30 hours', '4,200 Learners'],
      price: 1999,
      originalPrice: 3600,
      image: '📊',
      gradient: 'from-purple-500/30 to-pink-500/30',
    },
    {
      title: 'Options Trading Mastery',
      discount: '52% OFF',
      level: 'Intermediate to Advanced',
      rating: 4.9,
      reviews: 1200,
      description: 'Learn to trade options with confidence. Understand calls, puts, spreads, and advanced...',
      features: ['30 hours', '4,800 Students'],
      price: 2499,
      originalPrice: 5200,
      image: '₿',
      gradient: 'from-yellow-500/30 to-orange-500/30',
    },
  ];

  return (
    <section id="courses" className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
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
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-400 mb-4"
          >
            Our Popular Courses
          </motion.h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
            Choose from our comprehensive range of courses designed to take you from beginner to expert trader
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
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
              className="bg-gray-800/50 border border-blue-500/30 rounded-2xl overflow-hidden hover:border-blue-500 transition-all group relative"
            >
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 blur-2xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                animate={{ scale: hoveredIndex === index ? 1.2 : 0.8 }}
              />

              <div className={`relative h-48 bg-gradient-to-br ${course.gradient} flex items-center justify-center overflow-hidden`}>
                <motion.span
                  animate={{
                    scale: hoveredIndex === index ? 1.2 : 1,
                    rotate: hoveredIndex === index ? [0, 10, -10, 0] : 0
                  }}
                  transition={{ duration: 0.5 }}
                  className="text-8xl relative z-10"
                >
                  {course.image}
                </motion.span>

                {/* Animated discount badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, type: 'spring' }}
                  whileHover={{
                    scale: 1.2,
                    rotate: [0, -10, 10, 0],
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)'
                  }}
                  className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
                >
                  {course.discount}
                </motion.div>

                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: 'linear'
                  }}
                />
              </div>

              <div className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    className="text-blue-400 text-sm font-semibold bg-blue-500/10 px-2 py-1 rounded"
                  >
                    {course.level}
                  </motion.span>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-1"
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
                      className="text-yellow-400 text-lg"
                    >
                      ★
                    </motion.span>
                    <span className="text-white text-sm font-semibold">{course.rating}</span>
                    <span className="text-gray-400 text-sm">({course.reviews})</span>
                  </motion.div>
                </div>
                <motion.h3
                  whileHover={{ x: 5, color: '#3b82f6' }}
                  className="text-2xl font-bold text-white mb-3 transition-colors"
                >
                  {course.title}
                </motion.h3>
                <p className="text-gray-400 mb-4 line-clamp-2">{course.description}</p>
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  {course.features.map((feature, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.1, color: '#3b82f6' }}
                      className="transition-colors"
                    >
                      {feature}
                    </motion.span>
                  ))}
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <motion.span
                      animate={{
                        scale: hoveredIndex === index ? [1, 1.1, 1] : 1
                      }}
                      className="text-2xl font-bold text-blue-400"
                    >
                      ₹{course.price.toLocaleString()}
                    </motion.span>
                    <span className="text-gray-500 line-through ml-2">₹{course.originalPrice.toLocaleString()}</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 0 25px rgba(59, 130, 246, 0.5)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-all relative overflow-hidden group/btn"
                >
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="inline-block"
                  >
                    Enroll Now →
                  </motion.span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/courses">
            <motion.button
              whileHover={{
                scale: 1.1,
                boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)',
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg flex items-center gap-3 mx-auto transition-all relative overflow-hidden group"
            >
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
              <span>View All Courses</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

