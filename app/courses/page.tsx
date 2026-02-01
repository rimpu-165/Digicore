import Header from '../components/Header';
import CoursesHero from '../components/CoursesHero';
import CourseCard from '../components/CourseCard';
import ConsultationCTA from '../components/ConsultationCTA';
import Footer from '../components/Footer';

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      title: 'Evercrest Trading Pro V12 - Advanced Trading Software',
      discount: '37% OFF',
      level: 'Intermediate to Advanced',
      rating: 4.8,
      reviews: 1200,
      description: 'High precision TradingView based advanced trading software built on deep mathematical algorithms. Master professional-grade trading tools used by institutional traders.',
      features: [
        'Lifetime Access',
        'TradingView based Advanced Logic',
        'All Timeframes Supported',
        'Free Updates',
        'Setup Guide Provided',
        'Advanced Scanner Logic',
        'Private (Support) Group',
        'One-Time Payment'
      ],
      price: 29999,
      originalPrice: 47000,
      image: '💻',
      gradient: 'from-blue-500/30 to-purple-500/30',
    },
    {
      id: 2,
      title: 'Stock Market Mastery with Evercrest',
      discount: '62% OFF',
      level: 'Beginner to Advanced',
      rating: 4.9,
      reviews: 1200,
      description: 'Comprehensive course covering everything from basics to advanced strategies. Perfect for traders at any level looking to master the stock market.',
      features: [
        '40 hours',
        '1200 students',
        'Lifetime Access',
        'Live Trading Sessions',
        'Certificate of Completion',
        'Community Access'
      ],
      price: 2999,
      originalPrice: 44000,
      image: '📊',
      gradient: 'from-purple-500/30 to-pink-500/30',
    },
    {
      id: 3,
      title: 'Technical Analysis Pro',
      discount: '45% OFF',
      level: 'Intermediate',
      rating: 4.8,
      reviews: 1200,
      description: 'Master chart patterns, indicators, and technical analysis tools used by professional traders. Learn to read the market like a pro.',
      features: [
        '30 hours',
        '1200 students',
        'Advanced Charting Tools',
        'Strategy Backtesting',
        'Real-time Analysis',
        'Personal Mentorship'
      ],
      price: 1999,
      originalPrice: 3600,
      image: '📈',
      gradient: 'from-yellow-500/30 to-orange-500/30',
    },
    {
      id: 4,
      title: 'Options Trading Mastery',
      discount: '62% OFF',
      level: 'Intermediate to Advanced',
      rating: 4.9,
      reviews: 1200,
      description: 'Learn to trade options with confidence. Understand calls, puts, spreads, and advanced strategies used by professional options traders.',
      features: [
        '30 hours',
        '1200 students',
        'Options Calculator',
        'Strategy Templates',
        'Weekly Live Q&A',
        'Risk Analysis'
      ],
      price: 2499,
      originalPrice: 4300,
      image: '₿',
      gradient: 'from-cyan-500/30 to-teal-500/30',
    },
  ];

  return (
    <main className="min-h-screen bg-black">
      <Header activePage="Courses" />
      <CoursesHero />
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>
      <ConsultationCTA />
      <Footer />
    </main>
  );
}

