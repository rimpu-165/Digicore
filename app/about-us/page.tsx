import Header from '../components/Header';
import AboutHero from '../components/AboutHero';
import StatisticsSection from '../components/StatisticsSection';
import MissionVision from '../components/MissionVision';
import CoreValues from '../components/CoreValues';
import InstructorsSection from '../components/InstructorsSection';
import CredentialsSection from '../components/CredentialsSection';
import Footer from '../components/Footer';

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header activePage="About Us" />
      <AboutHero />
      <StatisticsSection />
      <MissionVision />
      <CoreValues />
      <InstructorsSection />
      <CredentialsSection />
      <Footer />
    </main>
  );
}

