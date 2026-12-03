import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VisionSection } from './components/VisionSection';
import { ServicesSection } from './components/ServicesSection';
import { NetworkExplorerSection } from './components/NetworkExplorerSection';
import { QuoteSection } from './components/QuoteSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [activeHubId, setActiveHubId] = useState<string>('chennai');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const sections: NavSectionId[] = ['hero', 'vision', 'services', 'network', 'quote'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        }
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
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
    <div className="min-h-screen bg-white text-[#172b3a]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />

        <VisionSection />

        <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />

        <NetworkExplorerSection
          activeHubId={activeHubId}
          onSelectHub={setActiveHubId}
        />

        <QuoteSection
          key={preselectedService ?? 'default'}
          preselectedService={preselectedService}
        />
      </main>

      <FooterSection onNavigate={handleNavigate} />

      {/* Reference-style Light Grey Scroll-To-Top Button */}
      {showScrollTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 h-11 w-11 rounded-full bg-[#d3d3d3] hover:bg-[#bcbcbc] text-[#333333] shadow-[0_4px_10px_rgba(0,0,0,0.12)] flex items-center justify-center transition-colors"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export default App;
