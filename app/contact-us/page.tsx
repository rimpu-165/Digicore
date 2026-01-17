import Header from '../components/Header';
import ContactHero from '../components/ContactHero';
import ContactInfoCards from '../components/ContactInfoCards';
import ContactForm from '../components/ContactForm';
import QuickSupport from '../components/QuickSupport';
import BusinessHours from '../components/BusinessHours';
import BookOrientation from '../components/BookOrientation';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header activePage="Contact Us" />
      <ContactHero />
      <ContactInfoCards />
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ContactForm />
          <div className="space-y-6">
            <QuickSupport />
            <BusinessHours />
            <BookOrientation />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
