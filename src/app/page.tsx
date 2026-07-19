import Hero from "@/components/home/Hero";
import CategorySection from "@/components/home/CategorySection";
import FeaturedSection from "@/components/home/FeaturedSection";
import ServicesSection from "@/components/home/ServicesSection";
import BrandsSection from "@/components/home/BrandsSection";
import ContactSection from "@/components/home/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedSection />
      <ServicesSection />
      <BrandsSection />
      <ContactSection />
    </>
  );
}
