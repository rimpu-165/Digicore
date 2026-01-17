'use client';

import { motion } from 'framer-motion';

export default function BusinessHours() {
  const hours = [
    { day: 'Monday - Friday', time: '10:00 AM - 6:00 PM' },
    { day: 'Saturday', time: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all group relative overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
        initial={{ scale: 0.8 }}
        whileHover={{ scale: 1.2 }}
      />
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors">
          Business Hours
        </h3>
        <div className="space-y-3 mb-4">
          {hours.map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex justify-between items-center"
            >
              <span className="text-gray-300">{item.day}</span>
              <span className="text-green-400 font-semibold">{item.time}</span>
            </motion.div>
          ))}
        </div>
        <p className="text-gray-400 text-sm">All times are in India Standard Time (IST)</p>
      </div>
    </motion.div>
  );
}

