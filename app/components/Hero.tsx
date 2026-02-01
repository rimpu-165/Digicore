'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';

const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false });

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const stats = [
    { value: '10,000+', label: 'Active Students', icon: '👥' },
    { value: '4.9/5', label: 'Average Rating', icon: '⭐' },
    { value: '100+', label: 'Hours of Content', icon: '📚' },
  ];

  // Floating particles
  const particles = Array.from({ length: 20 }, (_, i) => i);
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };
  const particleConfigs = useMemo(
    () =>
      particles.map((i) => ({
        startX: seededRandom(i + 1) * 100,
        startY: seededRandom(i + 101) * 100,
        endX: seededRandom(i + 201) * 100,
        endY: seededRandom(i + 301) * 100,
        duration: seededRandom(i + 401) * 10 + 10,
        delay: seededRandom(i + 501) * 5,
      })),
    [particles]
  );

  // Get window dimensions safely
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden"
    >
      <Hero3D />
      {/* Enhanced Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {particleConfigs.map((config, i) => (
          <motion.div
            key={i}
            initial={{
              x: `calc(${config.startX}vw)`,
              y: `calc(${config.startY}vh)`,
              opacity: 0
            }}
            animate={{
              y: [`calc(${config.startY}vh)`, `calc(${config.endY}vh)`],
              x: [`calc(${config.startX}vw)`, `calc(${config.endX}vw)`],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: config.duration,
              repeat: Infinity,
              delay: config.delay,
              ease: 'linear'
            }}
            className="absolute w-2 h-2 bg-blue-400 rounded-full blur-sm"
          />
        ))}

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.6, 0.2],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-20 w-48 h-48 sm:w-72 sm:h-72 bg-blue-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.6, 0.2],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 right-20 w-64 h-64 sm:w-96 sm:h-96 bg-purple-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.4, 0.1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/2 left-1/2 w-40 h-40 sm:w-64 sm:h-64 bg-blue-600 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 sm:pt-40 sm:pb-16 md:pt-48 md:pb-20 relative z-10"
      >
        <div className="text-center">
          {/* Limited Time Offer Banner with pulse effect */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.6,
              type: 'spring',
              stiffness: 100
            }}
            whileHover={{ scale: 1.1, y: -5 }}
            className="inline-flex items-center gap-2 bg-blue-500/20 border-2 border-blue-500/70 rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 backdrop-blur-sm relative overflow-hidden group"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="text-xl sm:text-2xl"
            >
              🚀
            </motion.div>
            <motion.span
              animate={{
                textShadow: [
                  '0 0 0px rgba(59, 130, 246, 0)',
                  '0 0 10px rgba(59, 130, 246, 0.8)',
                  '0 0 0px rgba(59, 130, 246, 0)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white font-bold text-sm sm:text-base md:text-lg"
            >
              Limited Time Offer - 40% Off
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
          </motion.div>

          {/* Main Headline with brand */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold mb-3 sm:mb-4 px-2"
          >
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-blue-400 inline-block"
              whileHover={{
                scale: 1.05,
                textShadow: '0 0 30px rgba(59, 130, 246, 0.8)'
              }}
            >
              Evercrest Commercial Brokers
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-white inline-block text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
              whileHover={{
                scale: 1.05,
                textShadow: '0 0 30px rgba(255, 255, 255, 0.5)'
              }}
            >
              precision, reliability &amp; growth
            </motion.span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4"
          >
            Trade execution and operations made precise. We pair disciplined strategy, expert guidance, and reliable processes to keep every decision clear and confident.
          </motion.p>

          {/* CTA Buttons with enhanced effects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 px-4"
          >
            <motion.button
              whileHover={{
                scale: 1.1,
                boxShadow: '0 0 40px rgba(59, 130, 246, 0.7)',
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 transition-all relative overflow-hidden group w-full sm:w-auto"
            >
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-xl sm:text-2xl"
              >
                →
              </motion.span>
              <span>Enroll Now</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
            <motion.button
              whileHover={{
                scale: 1.1,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-blue-500 text-blue-500 hover:bg-blue-500/10 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-xl font-bold text-base sm:text-lg transition-all relative overflow-hidden w-full sm:w-auto"
            >
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Free Orientation
              </motion.span>
            </motion.button>
          </motion.div>

          {/* Statistics with counter animation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto px-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 1.3 + index * 0.15,
                  type: 'spring',
                  stiffness: 100
                }}
                whileHover={{
                  scale: 1.15,
                  y: -10,
                  rotateY: 5,
                  z: 50
                }}
                className="text-center bg-gray-900/50 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-4 sm:p-5 md:p-6 hover:border-blue-500 transition-all cursor-pointer group"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                  className="text-3xl sm:text-4xl mb-2 sm:mb-3"
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 + index * 0.15 }}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-400 mb-1 sm:mb-2"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-sm sm:text-base md:text-lg group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

