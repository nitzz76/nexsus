import { useCallback, useState } from 'react';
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

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    window.scrollTo(0, 0);
  }, []);

  const handleSelectServiceQuote = useCallback(
    (serviceTitle: string, target: NavSectionId) => {
      setPreselectedService(serviceTitle);
      handleNavigate(target);
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <div key={activeSection} className="view-slide-in">
          {activeSection === 'hero' && (
            <HeroSection onNavigate={handleNavigate} />
          )}

          {activeSection === 'services' && (
            <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />
          )}

          {activeSection === 'network' && (
            <NetworkExplorerSection
              activeHubId={activeHubId}
              onSelectHub={setActiveHubId}
            />
          )}

          {activeSection === 'quote' && (
            <QuoteSection
              key={preselectedService ?? 'default'}
              preselectedService={preselectedService}
            />
          )}
        </div>
      </main>

      <FooterSection onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
