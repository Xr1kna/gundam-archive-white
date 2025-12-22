import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import StatsSection from '@/components/StatsSection';
import FeaturedSuits from '@/components/FeaturedSuits';
import Timeline from '@/components/Timeline';
import GallerySection from '@/components/GallerySection';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <FeaturedSuits />
        <Timeline />
        <GallerySection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;