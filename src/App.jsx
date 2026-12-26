import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturedBakes from "./components/FeaturedBakes";
import Branches from "./components/Branches";
import GiftBanner from "./components/GiftBanner";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedBakes />
        <Branches />
        <GiftBanner />
      </main>
      <Footer />
    </div>
  );
}
