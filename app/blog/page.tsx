import Header from '../components/Header';
import BlogHero from '../components/BlogHero';
import FeaturedArticle from '../components/FeaturedArticle';
import LatestArticles from '../components/LatestArticles';
import GetInTouch from '../components/GetInTouch';
import NewsletterSection from '../components/NewsletterSection';
import Footer from '../components/Footer';

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header activePage="Blog" />
      <BlogHero />
      <FeaturedArticle />
      <LatestArticles />
      <GetInTouch />
      <NewsletterSection />
      <Footer />
    </main>
  );
}

