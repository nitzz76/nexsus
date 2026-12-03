import { useCallback, useEffect, useState } from 'react';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { NetworkExplorerSection } from './components/NetworkExplorerSection';
import { QuoteSection } from './components/QuoteSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [activeHubId, setActiveHubId] = useState<string>('chennai');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const sections: NavSectionId[] = ['hero', 'services', 'network', 'quote'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        }
      },
      { threshold: 0.35 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(id);
  }, []);

  const handleSelectServiceQuote = useCallback(
    (serviceTitle: string, target: NavSectionId) => {
      setPreselectedService(serviceTitle);
      handleNavigate(target);
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          activeHubId={activeHubId}
          onSelectHub={setActiveHubId}
          onNavigate={handleNavigate}
        />

        <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />

        <NetworkExplorerSection
          activeHubId={activeHubId}
          onSelectHub={setActiveHubId}
        />

        <QuoteSection preselectedService={preselectedService} />
      </main>

      <FooterSection onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
