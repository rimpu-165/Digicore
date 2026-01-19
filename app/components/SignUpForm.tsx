'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '9876543210',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle sign up
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden py-20">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 right-20 w-72 h-72 bg-green-500 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="max-w-md mx-auto"
        >
          {/* Back to Home */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <Link href="/">
              <motion.div
                whileHover={{ x: -5, color: '#4ade80' }}
                className="flex items-center gap-2 text-green-400 cursor-pointer"
              >
                <span>←</span>
                <span>Back to Home</span>
              </motion.div>
            </Link>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-800/50 border border-green-500/30 rounded-2xl p-8 hover:border-green-500 transition-all group relative overflow-hidden"
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 bg-green-500/0 group-hover:bg-green-500/10 blur-xl transition-all duration-500"
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1.2 }}
            />

            <div className="relative z-10">
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-4xl font-bold text-green-400 mb-2"
              >
                Join Exactions &amp; Trade Operations
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-300 mb-8"
              >
                Build with a desk that values precision, discipline, and clarity.
              </motion.p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* First Name & Last Name */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="block text-white mb-2 font-semibold text-sm">First Name</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400">
                        👤
                      </span>
                      <motion.input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        whileFocus={{ scale: 1.02, boxShadow: '0 0 15px rgba(74, 222, 128, 0.3)' }}
                        className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-4 py-3 pl-10 text-white text-sm focus:border-green-500 focus:outline-none transition-all"
                      />
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 }}
                  >
                    <label className="block text-white mb-2 font-semibold text-sm">Last Name</label>
                    <motion.input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      whileFocus={{ scale: 1.02, boxShadow: '0 0 15px rgba(74, 222, 128, 0.3)' }}
                      className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-4 py-3 text-white text-sm focus:border-green-500 focus:outline-none transition-all"
                    />
                  </motion.div>
                </div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <label className="block text-white mb-2 font-semibold text-sm">Email Address</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400">
                      📧
                    </span>
                    <motion.input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      whileFocus={{ scale: 1.02, boxShadow: '0 0 15px rgba(74, 222, 128, 0.3)' }}
                      className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-4 py-3 pl-10 text-white text-sm focus:border-green-500 focus:outline-none transition-all"
                    />
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                >
                  <label className="block text-white mb-2 font-semibold text-sm">Phone Number</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400">
                      📞
                    </span>
                    <motion.input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      whileFocus={{ scale: 1.02, boxShadow: '0 0 15px rgba(74, 222, 128, 0.3)' }}
                      className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-4 py-3 pl-10 text-white text-sm focus:border-green-500 focus:outline-none transition-all"
                    />
                  </div>
                </motion.div>

                {/* Password */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <label className="block text-white mb-2 font-semibold text-sm">Password</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400">
                      🔒
                    </span>
                    <motion.input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      whileFocus={{ scale: 1.02, boxShadow: '0 0 15px rgba(74, 222, 128, 0.3)' }}
                      className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-4 py-3 pl-10 pr-10 text-white placeholder-gray-400 text-sm focus:border-green-500 focus:outline-none transition-all"
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-400"
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </motion.button>
                  </div>
                </motion.div>

                {/* Confirm Password */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 }}
                >
                  <label className="block text-white mb-2 font-semibold text-sm">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400">
                      🔒
                    </span>
                    <motion.input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      whileFocus={{ scale: 1.02, boxShadow: '0 0 15px rgba(74, 222, 128, 0.3)' }}
                      className="w-full bg-gray-900/50 border-2 border-green-500/30 rounded-xl px-4 py-3 pl-10 pr-10 text-white placeholder-gray-400 text-sm focus:border-green-500 focus:outline-none transition-all"
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-400"
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </motion.button>
                  </div>
                </motion.div>

                {/* Terms Agreement */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="flex items-start gap-3"
                >
                  <motion.input
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="mt-1 w-5 h-5 rounded border-green-500/30 bg-gray-900/50 text-green-500 focus:ring-green-500"
                  />
                  <label className="text-gray-300 text-sm">
                    I agree to the{' '}
                    <Link href="#" className="text-green-400 hover:underline">Terms of Service</Link>
                    {' '}and{' '}
                    <Link href="#" className="text-green-400 hover:underline">Privacy Policy</Link>
                  </label>
                </motion.div>

                {/* Create Account Button */}
                <motion.button
                  type="submit"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.95 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 0 30px rgba(74, 222, 128, 0.6)',
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-green-500 to-green-400 text-white py-4 rounded-xl font-bold text-lg transition-all relative overflow-hidden"
                >
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Create Account
                  </motion.span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.button>
              </form>

              {/* Sign In Link */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-6 text-center text-gray-300"
              >
                Already have an account?{' '}
                <Link href="/signin">
                  <motion.span
                    whileHover={{ color: '#4ade80', scale: 1.1 }}
                    className="text-green-400 font-semibold cursor-pointer"
                  >
                    Sign in here
                  </motion.span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

