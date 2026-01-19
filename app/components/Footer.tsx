'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Footer() {
  const quickLinks = ['Home', 'Contact', 'FAQs'];
  const courseLinks = ['About Us', 'Courses', 'Blog', 'Stock Market Mastery', 'Technical Analysis Pro', 'Options Trading', 'Risk Management'];
  const socialIcons = [
    { icon: '📸', name: 'Instagram', color: 'hover:text-pink-400', href: 'https://instagram.com/evercrestcommercial' },
    { icon: '📨', name: 'Telegram', color: 'hover:text-cyan-400', href: 'https://t.me/Evercrestfz' },
    { icon: '▶️', name: 'YouTube', color: 'hover:text-red-400', href: 'https://youtube.com/results?search_query=Evercrest+commercial+brokers' },
  ];

  return (
    <footer id="contact-us" className="bg-black text-white py-12 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + i * 0.2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            className="absolute w-1 h-1 bg-green-400 rounded-full"
            style={{
              left: `${(i * 5) % 100}%`,
              top: `${(i * 7) % 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 mb-4 cursor-pointer"
              >
                <motion.div
                  animate={{ 
                    boxShadow: [
                      '0 0 0px rgba(74, 222, 128, 0)',
                      '0 0 16px rgba(74, 222, 128, 0.55)',
                      '0 0 0px rgba(74, 222, 128, 0)'
                    ]
                  }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="w-12 h-12 bg-gradient-to-br from-emerald-300 via-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center relative overflow-hidden"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  <div className="absolute inset-[18%] rounded-[6px] bg-black/25 blur-[2px]" />
                  <span className="text-white font-extrabold text-lg tracking-tight relative z-10">E&T</span>
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 tracking-wide">
                    EXACTIONS &amp; TRADE OPERATIONS
                  </span>
                  <span className="text-green-400 font-bold text-xl leading-tight">
                    Exactions &amp; Trade Operations
                  </span>
                </div>
              </motion.div>
            </Link>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Exactions &amp; Trade Operations partners with Evercrest Commercial Brokers to deliver precise execution, disciplined trade operations, and clear reporting for long-term growth.
            </p>
            <div className="flex gap-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.3, 
                    y: -5,
                    rotate: [0, -10, 10, 0]
                  }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-2xl cursor-pointer transition-colors ${social.color}`}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <motion.h3
              whileHover={{ x: 5, color: '#4ade80' }}
              className="text-white font-bold text-lg mb-4 transition-colors"
            >
              Quick Links
            </motion.h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => {
                const href = link === 'Home' ? '/' : link === 'Contact' ? '/contact-us' : '/faqs';
                return (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <Link href={href}>
                      <motion.div
                        whileHover={{ 
                          x: 5, 
                          color: '#4ade80',
                          textShadow: '0 0 10px rgba(74, 222, 128, 0.5)'
                        }}
                        className="text-gray-400 hover:text-green-400 transition-colors inline-block cursor-pointer"
                      >
                        {link}
                      </motion.div>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.h3
              whileHover={{ x: 5, color: '#4ade80' }}
              className="text-white font-bold text-lg mb-4 transition-colors"
            >
              Courses
            </motion.h3>
            <ul className="space-y-2">
              {courseLinks.map((link, index) => {
                let href = '/courses';
                if (link === 'About Us') href = '/about-us';
                else if (link === 'Courses') href = '/courses';
                else if (link === 'Blog') href = '/blog';
                // For course-specific links, link to courses page
                return (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                  >
                    <Link href={href}>
                      <motion.div
                        whileHover={{ 
                          x: 5, 
                          color: '#4ade80',
                          textShadow: '0 0 10px rgba(74, 222, 128, 0.5)'
                        }}
                        className="text-gray-400 hover:text-green-400 transition-colors inline-block cursor-pointer"
                      >
                        {link}
                      </motion.div>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.h3
              whileHover={{ x: 5, color: '#4ade80' }}
              className="text-white font-bold text-lg mb-4 transition-colors"
            >
              Contact Info
            </motion.h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <motion.p
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer"
              >
                Exactions &amp; Trade Operations
              </motion.p>
              <motion.p
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer"
              >
                Company Chiefs: Ravikant Modi &amp; Rakesh Panchal
              </motion.p>
              <motion.p
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer"
              >
                Location: Dubai, UAE
              </motion.p>
              <motion.a
                href="tel:+917777800486"
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>📞</span>
                <span>+91 77778 00486</span>
              </motion.a>
              <motion.a
                href="mailto:Evercrestcommercialbrokers@gmail.com"
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer hover:underline flex items-center gap-2"
              >
                <span>✉️</span>
                <span>Evercrestcommercialbrokers@gmail.com</span>
              </motion.a>
              <motion.a
                href="https://instagram.com/evercrestcommercial"
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>📸</span>
                <span>@evercrestcommercial</span>
              </motion.a>
              <motion.a
                href="https://t.me/Evercrestfz"
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>📨</span>
                <span>t.me/Evercrestfz / @EvercrestCommercialbrokers</span>
              </motion.a>
              <motion.a
                href="https://youtube.com/results?search_query=Evercrest+Commercial+Brokers"
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 5, color: '#4ade80' }}
                className="transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>▶️</span>
                <span>Evercrest Commercial Brokers</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          className="border-2 border-green-500/50 rounded-xl p-6 mb-8 bg-gray-900/50 backdrop-blur-sm relative overflow-hidden group"
        >
          <motion.div
            className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 transition-all duration-500"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
          />
          <div className="relative z-10">
            <motion.h4
              whileHover={{ scale: 1.05 }}
              className="text-green-400 font-bold mb-2 text-lg"
            >
              Important Disclaimer
            </motion.h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Results are based on individual effort, practice, and market conditions. Exactions &amp; Trade Operations and Evercrest Commercial Brokers provide educational and operational support only and do not provide financial or investment advice.
            </p>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400"
        >
          <motion.p
            whileHover={{ scale: 1.05, color: '#4ade80' }}
            className="transition-colors"
          >
            © 2026 Exactions &amp; Trade Operations. All rights reserved.
          </motion.p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.1,
                  color: '#4ade80',
                  y: -2
                }}
                className="hover:text-green-400 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

