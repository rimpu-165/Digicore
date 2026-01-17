import Header from '../components/Header';
import FAQHero from '../components/FAQHero';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header activePage="FAQs" />
      <FAQHero />
      <FAQSection />
      <Footer />
    </main>
  );
}
