import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { NetworkExplorerSection } from './components/NetworkExplorerSection';
import { QuoteSection } from './components/QuoteSection';
import { FooterSection } from './components/FooterSection';
import { SectionTransitionCurtain } from './components/three/SectionTransitionCurtain';

export function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [activeHubId, setActiveHubId] = useState<string>('chennai');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const lenisRef = useRef<Lenis | null>(null);

  // Initial ThreeUI UplinkLoader boot sequence
  useEffect(() => {
    const timer = window.setTimeout(() => setIsBooting(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  // Smooth inertia scrolling with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(window.scrollY / maxScroll);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Track active section for floating dock pill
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

  const handleNavigate = useCallback((id: NavSectionId, label: string) => {
    setTransitionLabel(label);
    const targetEl = document.getElementById(id);

    window.setTimeout(() => {
      if (targetEl) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetEl, { immediate: false, duration: 1.1 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
      setActiveSection(id);
    }, 240);

    window.setTimeout(() => {
      setTransitionLabel(null);
    }, 880);
  }, []);

  const handleSelectServiceQuote = useCallback(
    (serviceTitle: string, target: NavSectionId) => {
      setPreselectedService(serviceTitle);
      handleNavigate(target, `NEXUS // QUOTE ${serviceTitle.toUpperCase()}`);
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SectionTransitionCurtain
        isBooting={isBooting}
        transitionLabel={transitionLabel}
      />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          activeHubId={activeHubId}
          scrollProgress={scrollProgress}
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
