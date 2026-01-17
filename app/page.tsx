import Header from './components/Header';
import Hero from './components/Hero';
import WhyChoose from './components/WhyChoose';
import PopularCourses from './components/PopularCourses';
import Testimonials from './components/Testimonials';
import FreeResources from './components/FreeResources';
import TradingInsights from './components/TradingInsights';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header activePage="Home" />
      <Hero />
      <WhyChoose />
      <PopularCourses />
      <Testimonials />
      <FreeResources />
      <TradingInsights />
      <CTA />
      <Footer />
    </main>
  );
}
