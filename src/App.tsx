import { useState } from 'react';
import { ApproachSection } from './components/ApproachSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OverviewBand } from './components/OverviewBand';
import { ServicesSection } from './components/ServicesSection';
import { WhoWeSupportSection } from './components/WhoWeSupportSection';
import { WhyFreelanceSection } from './components/WhyFreelanceSection';

/** Root single-page application for Glynis Krull Freelance Maintenance & Special Projects. */
export function App() {
  const [selectedClientType, setSelectedClientType] = useState<string>('');

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <OverviewBand />
        <ServicesSection />
        <WhyFreelanceSection />
        <WhoWeSupportSection onSelectClientType={setSelectedClientType} />
        <ApproachSection />
        <ExperienceSection />
        <ContactSection
          selectedClientType={selectedClientType}
          onSelectClientType={setSelectedClientType}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
