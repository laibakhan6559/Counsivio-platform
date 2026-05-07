import HomeHeroSection from '../components/sections/HomeHeroSection';
import HomeServicesSection from '../components/sections/HomeServicesSection';
import HomeUniqueSection from '../components/sections/HomeUniqueSection';
import HomeDifferenceSection from '../components/sections/HomeDifferenceSection';
import HomeReviewsSection from '../components/sections/HomeReviewsSection';

function Home() {
  return (
    <div className="space-y-16">
      <HomeHeroSection />
      <HomeServicesSection />
      <HomeUniqueSection />
      <HomeDifferenceSection />
      <HomeReviewsSection />
    </div>
  );
}

export default Home;
