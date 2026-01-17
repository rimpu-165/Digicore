'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden"
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
        initial={{ scale: 0.8 }}
        whileHover={{ scale: 1.2 }}
      />

      <div className="relative z-10">
        <motion.h2
          whileHover={{ x: 5, color: '#4ade80' }}
          className="text-3xl font-bold text-white mb-6 transition-colors"
        >
          Send Us a Message
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            { name: 'fullName', label: 'Full Name', placeholder: 'John Doe', type: 'text', icon: '👤' },
            { name: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email', icon: '📧' },
            { name: 'phone', label: 'Phone Number', placeholder: '+91 9211245400', type: 'tel', icon: '📞' },
          ].map((field, index) => (
            <motion.div
              key={field.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <label className="block text-white mb-2 font-semibold">{field.label}</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400 text-xl">
                  {field.icon}
                </span>
                <motion.input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[field.name as keyof typeof formData]}
                  onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                  whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(74, 222, 128, 0.3)' }}
                  className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-6 py-4 pl-12 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-all"
                />
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-white mb-2 font-semibold">Subject</label>
            <div className="relative">
              <motion.select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(74, 222, 128, 0.3)' }}
                className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-6 py-4 text-white focus:border-green-500 focus:outline-none transition-all appearance-none"
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="course">Course Information</option>
                <option value="support">Technical Support</option>
                <option value="other">Other</option>
              </motion.select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400">▼</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-white mb-2 font-semibold">Message</label>
            <motion.textarea
              placeholder="Tell us how we can help you..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(74, 222, 128, 0.3)' }}
              rows={6}
              className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-6 py-4 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none transition-all resize-none"
            />
          </motion.div>

          <motion.button
            type="submit"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 30px rgba(74, 222, 128, 0.6)',
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-lg transition-all relative overflow-hidden group/btn"
          >
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-block"
            >
              Send Message →
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
