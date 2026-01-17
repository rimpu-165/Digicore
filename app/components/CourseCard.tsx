'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Course {
  id: number;
  title: string;
  discount: string;
  level: string;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  price: number;
  originalPrice: number;
  image: string;
  gradient: string;
}

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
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
        rotateY: 3,
        z: 50
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="bg-gray-800/50 border border-green-500/30 rounded-2xl overflow-hidden hover:border-green-500 transition-all relative group"
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-2xl transition-all duration-500"
        initial={{ scale: 0.8 }}
        animate={{ scale: hovered ? 1.2 : 0.8 }}
      />

      {/* Image Section */}
      <div className={`relative h-64 bg-gradient-to-br ${course.gradient} flex items-center justify-center overflow-hidden`}>
        <motion.div
          animate={{ 
            scale: hovered ? 1.2 : 1,
            rotate: hovered ? [0, 5, -5, 0] : 0
          }}
          transition={{ duration: 0.5 }}
          className="text-9xl relative z-10"
        >
          {course.image}
        </motion.div>

        {/* Discount Badge */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
          whileHover={{ 
            scale: 1.2,
            rotate: [0, -10, 10, 0],
            boxShadow: '0 0 25px rgba(74, 222, 128, 0.8)'
          }}
          className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-20"
        >
          {course.discount}
        </motion.div>

        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            repeatDelay: 2,
            ease: 'linear'
          }}
        />
      </div>

      {/* Content Section */}
      <div className="p-6 relative z-10">
        {/* Level and Rating */}
        <div className="flex items-center justify-between mb-3">
          <motion.span
            whileHover={{ scale: 1.1 }}
            className="text-green-400 text-sm font-semibold bg-green-500/10 px-3 py-1 rounded-full"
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

        {/* Title */}
        <motion.h3
          whileHover={{ x: 5, color: '#4ade80' }}
          className="text-2xl font-bold text-white mb-3 transition-colors"
        >
          {course.title}
        </motion.h3>

        {/* Description */}
        <p className="text-gray-400 mb-4 leading-relaxed">
          {course.description}
        </p>

        {/* Features List */}
        <div className="mb-6">
          <h4 className="text-white font-semibold mb-3 text-lg">What's included:</h4>
          <ul className="space-y-2">
            {course.features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + i * 0.05 }}
                whileHover={{ x: 5, color: '#4ade80' }}
                className="text-gray-400 text-sm flex items-center gap-2 transition-colors"
              >
                <motion.span
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, 0]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                  className="text-green-400"
                >
                  ✓
                </motion.span>
                {feature}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <motion.span
              animate={{ 
                scale: hovered ? [1, 1.1, 1] : 1
              }}
              className="text-3xl font-bold text-green-400"
            >
              ₹{course.price.toLocaleString()}
            </motion.span>
            <span className="text-gray-500 line-through ml-3 text-lg">
              ₹{course.originalPrice.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 25px rgba(74, 222, 128, 0.5)',
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all relative overflow-hidden group/btn"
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
          <motion.button
            whileHover={{ 
              scale: 1.05,
              borderColor: '#4ade80',
              backgroundColor: 'rgba(74, 222, 128, 0.1)',
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 bg-transparent border-2 border-green-500 text-green-500 hover:bg-green-500/10 py-3 rounded-lg font-semibold transition-all"
          >
            Learn More
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

