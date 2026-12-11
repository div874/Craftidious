import HeroSection from '@/components/HeroSection';
import ScrollingBanner from '@/components/ScrollingBanner';
import CollectionGrid from '@/components/CollectionGrid';
import PromoBanners from '@/components/PromoBanners';
import FeaturedProducts from '@/components/FeaturedProducts';
import BrandStory from '@/components/BrandStory';
import CraftsmanshipSection from '@/components/CraftsmanshipSection';
import CustomOrderCTA from '@/components/CustomOrderCTA';
import InstagramGallery from '@/components/InstagramGallery';
import TrustStrip from '@/components/TrustStrip';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ScrollingBanner />
      <CollectionGrid />
      <PromoBanners />
      <FeaturedProducts />
      <BrandStory />
      <CraftsmanshipSection />
      <CustomOrderCTA />
      <InstagramGallery />
      <TrustStrip />
    </main>
  );
}
