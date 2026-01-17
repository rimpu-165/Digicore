'use client';

import { motion } from 'framer-motion';

export default function GetInTouch() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-green-600/20 via-green-500/20 to-green-600/20 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1.2 }}
          />

          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="text-4xl font-bold text-green-400 mb-4 text-center"
            >
              Get in Touch
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-300 text-center mb-8 text-lg"
            >
              Have questions? We'd love to hear from you. Send us a message and we'll get back shortly.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: '📧',
                  title: 'Email Us',
                  info: 'customer.service@digicorewealthbuilders.com',
                  note: 'We reply within 24 hours',
                },
                {
                  icon: '📞',
                  title: 'Call Us',
                  info: '+91 9291234560',
                  note: 'Mon-Sat, 10 AM - 6 PM IST',
                },
                {
                  icon: '📍',
                  title: 'Visit Us',
                  info: 'Digi Core Wealth Builders Private Limited, 103, Theter Centre, Gurgaon - 122018',
                  note: '',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="bg-gray-800/50 border border-green-500/30 rounded-xl p-6 hover:border-green-500 transition-all text-center"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                    className="text-4xl mb-4"
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-green-400 mb-2 font-semibold">{item.info}</p>
                  {item.note && (
                    <p className="text-gray-400 text-sm">{item.note}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
