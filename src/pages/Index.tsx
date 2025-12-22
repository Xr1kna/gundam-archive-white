import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturedSuits from '@/components/FeaturedSuits';
import Timeline from '@/components/Timeline';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturedSuits />
        <Timeline />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
