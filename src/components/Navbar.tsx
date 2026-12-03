import { useEffect, useState } from 'react';
import { Anchor, Menu, X } from 'lucide-react';

export type NavPageId =
  | 'home'
  | 'services'
  | 'how-it-works'
  | 'network'
  | 'about'
  | 'contact';

interface NavbarProps {
  activePage: NavPageId;
  onNavigate: (id: NavPageId) => void;
}

const NAV_ITEMS: { id: NavPageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'network', label: 'Global Network' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: NavPageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'corporate-header-scrolled py-3' : 'corporate-header-light py-4'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
              scrolled ? 'bg-[#D4AF37] text-[#0a192f]' : 'bg-[#0b2133] text-white'
            }`}
          >
            <Anchor className="h-5 w-5" />
          </span>
          <div>
            <div
              className={`font-display text-base font-extrabold tracking-tight leading-none transition-colors ${
                scrolled ? 'text-white' : 'text-[#0a192f]'
              }`}
            >
              NEXUS LOGISTICS
            </div>
            <div
              className={`font-mono text-[10px] tracking-[0.14em] mt-0.5 uppercase transition-colors ${
                scrolled ? 'text-[#D4AF37]' : 'text-[#687887]'
              }`}
            >
              &amp; Export Pvt Ltd
            </div>
          </div>
        </button>

        {/* Desktop Nav Links (Uppercase Bold + Gold Underline) */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative px-3 py-2 text-[13px] font-bold uppercase tracking-[0.8px] transition-colors group ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : scrolled
                      ? 'text-white hover:text-[#D4AF37]'
                      : 'text-[#0a192f] hover:text-[#D4AF37]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
                    isActive ? 'w-3/5' : 'w-0 group-hover:w-3/5'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Gold Outline Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-full border-[1.5px] border-[#D4AF37] px-5 py-2 text-[12px] font-bold uppercase tracking-[1px] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0a192f] transition-all shadow-[0_0_15px_rgba(212,175,55,0.12)] hover:shadow-[0_0_24px_rgba(212,175,55,0.35)]"
          >
            Request Quote
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((v) => !v)}
            className={`lg:hidden rounded-lg p-2 border transition-colors ${
              scrolled
                ? 'border-white/30 text-white'
                : 'border-[#0a192f]/30 text-[#0a192f]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a192f] border-t border-white/10 px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                activePage === item.id
                  ? 'bg-[#D4AF37] text-[#0a192f]'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
