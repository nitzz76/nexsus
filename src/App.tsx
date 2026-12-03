import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar, type NavPageId } from './components/Navbar';
import { PageHeader } from './components/PageHeader';
import { HeroSection } from './components/HeroSection';
import { VisionSection } from './components/VisionSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { NetworkExplorerSection } from './components/NetworkExplorerSection';
import { QuoteSection } from './components/QuoteSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';

const PATH_TO_PAGE: Record<string, NavPageId> = {
  '/': 'home',
  '/services': 'services',
  '/how-it-works': 'how-it-works',
  '/network': 'network',
  '/about': 'about',
  '/contact': 'contact',
};

const PAGE_TO_PATH: Record<NavPageId, string> = {
  home: '/',
  services: '/services',
  'how-it-works': '/how-it-works',
  network: '/network',
  about: '/about',
  contact: '/contact',
};

function getPageFromLocation(): NavPageId {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_PAGE[path] ?? 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<NavPageId>(() => getPageFromLocation());
  const [activeHubId, setActiveHubId] = useState<string>('chennai');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getPageFromLocation());
      window.scrollTo(0, 0);
    };
    const onScroll = () => setShowScrollTop(window.scrollY > 400);

    window.addEventListener('popstate', onPopState);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleNavigate = useCallback((id: NavPageId) => {
    const targetPath = PAGE_TO_PATH[id];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActivePage(id);
    window.scrollTo(0, 0);
  }, []);

  const handleSelectServiceQuote = useCallback(
    (serviceTitle: string, target: NavPageId) => {
      setPreselectedService(serviceTitle);
      handleNavigate(target);
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172b3a]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <VisionSection />
            <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />
            <QuoteSection
              key={preselectedService ?? 'default'}
              preselectedService={preselectedService}
            />
          </>
        )}

        {activePage === 'services' && (
          <>
            <PageHeader
              title="Freight & Export Services"
              subtitle="Six integrated logistics divisions covering air cargo, ocean FCL/LCL shipping, road transport, customs clearance, warehousing, and export crating."
              currentPage="Services"
              onNavigate={handleNavigate}
            />
            <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />
          </>
        )}

        {activePage === 'how-it-works' && (
          <>
            <PageHeader
              title="How Our Export Process Works"
              subtitle="From factory stuffing and ISPM-15 crating to ICEGATE customs clearance and final-mile delivery across 120+ international ports."
              currentPage="How It Works"
              onNavigate={handleNavigate}
            />
            <HowItWorksSection onNavigate={handleNavigate} />
          </>
        )}

        {activePage === 'network' && (
          <>
            <PageHeader
              title="Global Network & Transit Schedules"
              subtitle="Direct air and ocean corridors connecting Chennai (INMAA) and Colombo (LKCMB) to Asia, Middle East, Europe, and Americas."
              currentPage="Global Network"
              onNavigate={handleNavigate}
            />
            <NetworkExplorerSection
              activeHubId={activeHubId}
              onSelectHub={setActiveHubId}
            />
          </>
        )}

        {activePage === 'about' && (
          <>
            <PageHeader
              title="About Nexus Logistics & Export"
              subtitle="Corporate profile, regulatory standards, and operational leadership across India and Sri Lanka."
              currentPage="About"
              onNavigate={handleNavigate}
            />
            <div className="pt-4">
              <VisionSection />
            </div>
            <ContactSection />
          </>
        )}

        {activePage === 'contact' && (
          <>
            <PageHeader
              title="Contact & Freight Quotation"
              subtitle="Connect with our Chennai Headquarters or Colombo Maritime Desk for tailored export rates and customs scheduling."
              currentPage="Contact"
              onNavigate={handleNavigate}
            />
            <ContactSection />
            <QuoteSection
              key={preselectedService ?? 'default'}
              preselectedService={preselectedService}
            />
          </>
        )}
      </main>

      <FooterSection onNavigate={handleNavigate} />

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
