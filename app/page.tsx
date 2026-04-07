import { HeroSection } from "@/components/HeroSection";
import { CategoryGrid } from "@/components/CategoryGrid";
import { NewArrivals } from "@/components/NewArrivals";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { FeaturedCollection } from "@/components/FeaturedCollection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { InstagramFeed } from "@/components/InstagramFeed";
import { LocationSection } from "@/components/LocationSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <NewArrivals />
      <WhyChooseUs />
      <FeaturedCollection />
      <ReviewsSection />
      <InstagramFeed />
      <LocationSection />
    </>
  );
}
