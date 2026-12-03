import type { NavPageId } from './Navbar';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  currentPage: string;
  onNavigate: (id: NavPageId) => void;
}

export function PageHeader({
  title,
  subtitle,
  currentPage,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="pt-28 pb-10 bg-white border-b border-[#eaeaea]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#687887] mb-3"
        >
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-[#D4AF37] transition-colors"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#0a192f]">{currentPage}</span>
        </nav>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0a192f]">
          {title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#687887] max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
