'use client';

import { motion } from 'framer-motion';

export default function ContactInfoCards() {
  const contactMethods = [
    {
      icon: '📧',
      title: 'Email Us',
      info: 'Evercrestcommercialbrokers@gmail.com',
      note: 'We reply within 24 hours',
    },
    {
      icon: '📞',
      title: 'Call Us',
      info: '+91 77778 00486',
      note: 'Mon - Sat, 10 AM - 6 PM IST',
    },
    {
      icon: '📍',
      title: 'Visit Us',
      company: 'Exactions & Trade Operations',
      info: 'Dubai, UAE | Telegram: @EvercrestCommercialbrokers',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.05,
                rotateY: 5,
                z: 50
              }}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all text-center group relative overflow-hidden"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/20 blur-xl transition-all duration-500"
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.2 }}
              />

              <div className="relative z-10">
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
                  className="text-5xl mb-4"
                >
                  {method.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                  {method.title}
                </h3>
                {method.company && (
                  <p className="text-green-400 mb-2 font-semibold">{method.company}</p>
                )}
                <p className="text-green-400 mb-2 font-semibold">{method.info}</p>
                {method.note && (
                  <p className="text-gray-400 text-sm">{method.note}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

