import OceanBackground   from './components/OceanBackground.jsx';
import Bubbles           from './components/Bubbles.jsx';
import FishAnimation     from './components/FishAnimation.jsx';
import Navbar            from './components/Navbar.jsx';
import HeroSection       from './components/HeroSection.jsx';
import MarqueeTicker     from './components/MarqueeTicker.jsx';
import CrewSection       from './components/CrewSection.jsx';
import VenueSection      from './components/VenueSection.jsx';
import PresensiSection   from './components/PresensiSection.jsx';
import SertifikatSection from './components/SertifikatSection.jsx';
import ArsipSection      from './components/ArsipSection.jsx';
import VideoSection      from './components/VideoSection.jsx';
import PenginapanSection from './components/PenginapanSection.jsx';
import PesanSection      from './components/PesanSection.jsx';
import Footer            from './components/FooterSection.jsx';
import ScrollToTop       from './components/ScrollToTop.jsx';
import DepthMeter        from './components/DepthMeter.jsx';
import MusicPlayer       from './components/MusicPlayer.jsx';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: '#020917' }}>
      {/* === GLOBAL LAYERS === */}
      <OceanBackground />
      <Bubbles />
      <FishAnimation />

      {/* === NAVIGATION === */}
      <Navbar />

      {/* === DEPTH METER (right side) === */}
      <DepthMeter />

      {/* === MAIN CONTENT === */}
      <main>
        <HeroSection />
        <CrewSection />
        <MarqueeTicker />
        <VenueSection />
        <PresensiSection />
        <SertifikatSection />
        <ArsipSection />
        <VideoSection />
        <PenginapanSection />
        <PesanSection />
      </main>

      {/* === FOOTER === */}
      <Footer />

      {/* === FLOATING UI (bottom corners) === */}
      {/* Bottom-left: scroll to top submarine */}
      <ScrollToTop />

      {/* Bottom-right: music player */}
      <MusicPlayer />
    </div>
  );
}
