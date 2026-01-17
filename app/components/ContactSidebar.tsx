'use client';

import { motion } from 'framer-motion';

export default function ContactSidebar() {
  return (
    <div className="space-y-6">
      {/* Quick Support */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all group relative overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
          initial={{ scale: 0.8 }}
          whileHover={{ scale: 1.2 }}
        />
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-green-400 mb-3">Quick Support</h3>
          <p className="text-gray-300 mb-4">Need immediate help? Contact us directly on WhatsApp.</p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
          >
            <span>💬</span>
            Chat on WhatsApp
          </motion.button>
        </div>
      </motion.div>

      {/* Business Hours */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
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
          <h3 className="text-xl font-bold text-green-400 mb-4">Business Hours</h3>
          <div className="space-y-3 text-gray-300">
            <div className="flex justify-between">
              <span>Monday - Friday</span>
              <span className="text-green-400">10:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Saturday</span>
              <span className="text-green-400">10:00 AM - 4:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Sunday</span>
              <span className="text-red-400">Closed</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm mt-4">All times are in India Standard Time (IST)</p>
        </div>
      </motion.div>

      {/* Book Orientation */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-6 hover:border-green-500 transition-all group relative overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
          initial={{ scale: 0.8 }}
          whileHover={{ scale: 1.2 }}
        />
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-green-400 mb-3">Book a Free Orientation</h3>
          <p className="text-gray-300 mb-4">Schedule a 1-on-1 session with our experts to learn more.</p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all"
          >
            Schedule Now
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

