import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';
import { HeroSection } from '@/components/home/HeroSection';
import { BenefitsBar } from '@/components/home/BenefitsBar';
import { CollectionsGrid } from '@/components/home/CollectionsGrid';
import { BestSellers } from '@/components/home/BestSellers';
import { CustomizationSection } from '@/components/home/CustomizationSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { InstagramGallery } from '@/components/home/InstagramGallery';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <BenefitsBar />
        <CollectionsGrid />
        <BestSellers />
        <CustomizationSection />
        <TestimonialsSection />
        <InstagramGallery />
      </main>
      <Footer />
      <MobileNav />
      <CartDrawer />
      <WhatsAppWidget />
    </div>
  );
};

export default Index;
