'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'What makes DigiCore different from other trading education platforms?',
      answer: 'DigiCore combines cutting-edge technology, psychological discipline, and proven strategies to deliver the most advanced trading education available. We offer personalized mentorship, comprehensive curriculum, and a supportive community of traders.',
    },
    {
      question: 'Do I need prior trading experience to enroll in your courses?',
      answer: 'No prior experience is required! Our courses are designed for traders at all levels, from complete beginners to advanced traders looking to refine their strategies. We offer courses ranging from beginner to expert level.',
    },
    {
      question: 'What is included in the course enrollment?',
      answer: 'Course enrollment includes lifetime access to video content, downloadable resources, access to our private community, live trading sessions, and ongoing support from our expert instructors.',
    },
    {
      question: 'Are the courses self-paced or scheduled?',
      answer: 'Our courses are primarily self-paced, allowing you to learn at your own convenience. However, we also offer scheduled live sessions, webinars, and Q&A sessions for interactive learning.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, UPI, net banking, and digital wallets. All transactions are secure and encrypted.',
    },
    {
      question: 'Is there a refund policy?',
      answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with your course within 30 days of enrollment, you can request a full refund.',
    },
    {
      question: 'How do I access the course materials after enrollment?',
      answer: 'Once enrolled, you\'ll receive login credentials to access our learning platform. All course materials, videos, and resources will be available in your dashboard immediately.',
    },
    {
      question: 'Can I get personalized mentorship?',
      answer: 'Yes! Many of our courses include one-on-one mentorship sessions with our expert instructors. You can also book additional sessions through our platform.',
    },
    {
      question: 'Do you provide certificates upon completion?',
      answer: 'Yes, upon successful completion of any course, you\'ll receive a certificate of completion that you can add to your professional profile.',
    },
    {
      question: 'What support is available if I have questions?',
      answer: 'We provide multiple support channels including email support, WhatsApp chat, community forums, and scheduled Q&A sessions. Our support team typically responds within 24 hours.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800/50 border border-green-500/30 rounded-2xl overflow-hidden hover:border-green-500 transition-all group"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                whileHover={{ backgroundColor: 'rgba(74, 222, 128, 0.1)' }}
              >
                <motion.h3
                  animate={{ color: openIndex === index ? '#4ade80' : '#ffffff' }}
                  className="text-lg md:text-xl font-bold pr-4"
                >
                  {faq.question}
                </motion.h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-green-400 text-2xl flex-shrink-0"
                >
                  ▼
                </motion.div>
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
                    <motion.p
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      exit={{ y: -10 }}
                      className="px-6 pb-5 text-gray-300 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.p>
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
