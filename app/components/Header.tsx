'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface HeaderProps {
  activePage?: string;
}

export default function Header({ activePage = 'Home' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Courses', 'About Us', 'Blog', 'Contact Us', 'FAQs'];

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/95 backdrop-blur-xl shadow-2xl shadow-blue-500/20' : 'bg-black/80 backdrop-blur-sm'
        }`}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 0px rgba(59, 130, 246, 0)',
                  '0 0 22px rgba(59, 130, 246, 0.55)',
                  '0 0 0px rgba(59, 130, 246, 0)'
                ]
              }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-300 via-blue-500 to-purple-700 flex items-center justify-center relative overflow-hidden"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
              />
              <div className="absolute inset-[18%] rounded-[6px] bg-black/25 blur-[2px]" />
              <span className="text-white font-extrabold text-lg tracking-tight relative z-10">
                ECB
              </span>
            </motion.div>
            <div className="flex flex-col">
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xs text-gray-400 hidden sm:block"
              >
                EVERCREST COMMERCIAL
              </motion.span>
              <span className="text-blue-400 font-bold text-sm sm:text-lg md:text-xl group-hover:text-blue-300 transition-colors text-left leading-tight">
                <span className="hidden sm:inline">Evercrest Commercial Brokers</span>
                <span className="sm:hidden">ECB</span>
              </span>
            </div>
          </motion.div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => {
            const href = item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`;
            const isActive = item === activePage;
            return (
              <Link key={item} href={href}>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
                  whileHover={{
                    scale: 1.15,
                    y: -2,
                    color: '#3b82f6',
                    textShadow: '0 0 10px rgba(59, 130, 246, 0.5)'
                  }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative text-white hover:text-blue-400 transition-colors cursor-pointer ${isActive ? 'text-blue-400' : ''
                    }`}
                >
                  {item}
                  {isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-400"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  {!isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-400"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/signin" className="hidden md:block">
            <motion.button
              whileHover={{
                scale: 1.1,
                boxShadow: '0 0 25px rgba(59, 130, 246, 0.6)',
                backgroundColor: '#2563eb'
              }}
              whileTap={{ scale: 0.9 }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold text-sm sm:text-base transition-all relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative z-10">Login</span>
            </motion.button>
          </Link>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <motion.div
              animate={mobileMenuOpen ? { rotate: 180 } : { rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              ☰
            </motion.div>
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-t border-blue-500/30"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navItems.map((item, index) => {
                const href = item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`;
                return (
                  <Link key={item} href={href}>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10, color: '#3b82f6' }}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-white hover:text-blue-400 transition-colors py-2 ${item === activePage ? 'text-blue-400' : ''
                        }`}
                    >
                      {item}
                    </motion.div>
                  </Link>
                );
              })}
              <Link href="/signin">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1 }}
                  whileHover={{ x: 10, color: '#3b82f6' }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white hover:text-blue-400 transition-colors py-2 font-semibold"
                >
                  Login
                </motion.div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

