import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { BenefitsSection } from "./components/BenefitsSection";
import { PlatformSection } from "./components/PlatformSection";
import { DetailedFeatures } from "./components/DetailedFeatures";
import { ContactCTA } from "./components/ContactCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <BenefitsSection />
        <PlatformSection />
        <DetailedFeatures />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
