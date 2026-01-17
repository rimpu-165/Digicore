'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      category: 'General',
      question: 'What is DigiCore and what do you offer?',
      answer: 'DigiCore is a leading trading education institute that provides comprehensive courses, advanced trading software, and expert mentorship to help traders master the stock market. We offer courses ranging from beginner to advanced levels, covering technical analysis, options trading, risk management, and more.',
    },
    {
      category: 'Courses',
      question: 'How do I enroll in a course?',
      answer: 'You can enroll in any course by clicking the "Enroll Now" button on the course page. You\'ll be redirected to our secure payment gateway. After successful payment, you\'ll receive immediate access to the course materials and resources.',
    },
    {
      category: 'Courses',
      question: 'Do you offer lifetime access to courses?',
      answer: 'Yes! Most of our courses come with lifetime access, including all future updates and new content. You can learn at your own pace and revisit the materials anytime.',
    },
    {
      category: 'Payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, UPI, net banking, and digital wallets. All transactions are secured through our payment gateway partners.',
    },
    {
      category: 'Payment',
      question: 'Do you offer refunds?',
      answer: 'We offer a 7-day money-back guarantee if you\'re not satisfied with your purchase. Please contact our support team within 7 days of enrollment for a full refund.',
    },
    {
      category: 'Technical',
      question: 'What are the system requirements for the courses?',
      answer: 'Our courses are accessible on any device with an internet connection - desktop, laptop, tablet, or smartphone. For the best experience, we recommend a stable internet connection and a modern web browser.',
    },
    {
      category: 'Support',
      question: 'How can I get help if I have questions?',
      answer: 'You can reach out to us through email at exampl@gmail.com, call us at +91 99999999, or use our WhatsApp support for immediate assistance. We also have a dedicated support group for enrolled students.',
    },
    {
      category: 'General',
      question: 'Are the courses suitable for beginners?',
      answer: 'Absolutely! We have courses designed specifically for beginners, starting with the basics of stock market trading. Our curriculum is structured to take you from a complete beginner to an expert trader.',
    },
    {
      category: 'Courses',
      question: 'Can I access courses on mobile devices?',
      answer: 'Yes, all our courses are fully responsive and can be accessed on mobile devices, tablets, and desktops. You can learn on the go, anytime, anywhere.',
    },
    {
      category: 'General',
      question: 'Do you provide certificates upon completion?',
      answer: 'Yes, upon successful completion of a course, you\'ll receive a certificate of completion that you can add to your professional profile or resume.',
    },
  ];

  const categories = ['All', 'General', 'Courses', 'Payment', 'Technical', 'Support'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFAQs = selectedCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.1,
                y: -3,
                boxShadow: '0 0 20px rgba(74, 222, 128, 0.5)'
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedCategory(category);
                setOpenIndex(null);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-800/50 border border-green-500/30 text-gray-300 hover:border-green-500 hover:text-green-400'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFAQs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800/50 border border-green-500/30 rounded-xl overflow-hidden hover:border-green-500 transition-all group"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
                whileHover={{ x: 5 }}
              >
                <div className="flex items-center gap-4 flex-1">
                  <motion.span
                    animate={{ 
                      rotate: openIndex === index ? 180 : 0,
                      scale: openIndex === index ? 1.2 : 1
                    }}
                    className="text-green-400 text-2xl"
                  >
                    ❓
                  </motion.span>
                  <h3 className="text-lg font-bold text-white group-hover:text-green-400 transition-colors flex-1">
                    {faq.question}
                  </h3>
                </div>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className="text-green-400 text-2xl"
                >
                  ▼
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 pl-16">
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

