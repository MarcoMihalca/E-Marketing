import { CommunityBand } from './components/CommunityBand';
import { Footer } from './components/Footer';
import { GameLibrary } from './components/GameLibrary';
import { HardwareShowcase } from './components/HardwareShowcase';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RetailPartners } from './components/RetailPartners';
import { VitaAssistant } from './components/VitaAssistant';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0C10]">
      <Header />
      <main id="continut-principal" tabIndex={-1}>
        <Hero />
        <HardwareShowcase />
        <GameLibrary />
        <RetailPartners />
        <CommunityBand />
      </main>
      <Footer />
      <VitaAssistant />
    </div>
  );
}
