import "./App.css"; 
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import SpeedTestSection from "./SpeedTestSection";
import TroubleshootSection from "./TroubleshootSection";
import CapabilitiesSection from "./CapabilitiesSection";
import PopularPackages from "./PopularPackages";
import ComplaintSection from "./ComplaintSection";
import ProductsSection from "./ProductsSection";
import Footer from "./Footer";

function App() {
  return (
    <div className="bg-[#161722] text-white font-dm-sans min-h-screen selection:bg-[#1E62D0] selection:text-white">
      <Navbar />
      <HeroSection />
      <SpeedTestSection />
      <TroubleshootSection />
      <CapabilitiesSection />
      <PopularPackages />
      <ComplaintSection />
      <ProductsSection />
      <Footer />
    </div>
  );
}

export default App;
