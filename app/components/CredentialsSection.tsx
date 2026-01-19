'use client';

import { motion } from 'framer-motion';

export default function CredentialsSection() {
  const credentials = [
    'Accredited by International Trading Education Council',
    'Member of Global Trading Educators Network',
    'Certified by Financial Markets Association',
    'ISO 9001:2015 Certified Educational Institution',
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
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
            Credentials & Recognition
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            Trusted and certified by leading global trading education bodies
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden max-w-5xl mx-auto"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1.2 }}
          />

          <div className="relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {credentials.map((credential, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className="flex items-center gap-3 text-green-400 group/item"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 15, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                    className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:bg-green-500/40 transition-colors"
                  >
                    <span className="text-green-400 text-lg">✓</span>
                  </motion.div>
                  <span className="text-white group-hover/item:text-green-300 transition-colors">
                    {credential}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border-t border-green-500/30 my-8"
            />

            {/* Global Recognition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity
                }}
                className="text-6xl mb-4 inline-block"
              >
                🌍
              </motion.div>
              <motion.h3
                whileHover={{ scale: 1.05, color: '#4ade80' }}
                className="text-3xl font-bold text-green-400 mb-4 transition-colors"
              >
                Global Recognition
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto"
              >
                Our operational playbooks are used across desks in 50+ countries, making Exactions &amp; Trade Operations a trusted partner for disciplined trade execution.
              </motion.p>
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
      </div>
    </section>
  );
}

