import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PAGE_ROUTES, TOP_NAV_ITEMS } from '../../data/navigation';
import { RouteId } from '../../types';

interface NavbarProps {
  currentRoute: RouteId;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-[#FAF9F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
        >
          <span className="text-[#EA580C]">Freelancer&apos;s</span> Colony
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {TOP_NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] ${
                  isActive
                    ? 'text-[#141413] underline decoration-[#EA580C] decoration-2 underline-offset-8'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#141413] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 text-[#141413] transition-colors hover:bg-black/5 md:hidden focus-visible:outline-2 focus-visible:outline-[#EA580C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-t border-black/[0.08] bg-[#FAF9F7] px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {PAGE_ROUTES.map((route) => {
              const isActive = currentRoute === route.id;
              return (
                <a
                  key={route.id}
                  href={route.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(route.path);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EA580C]/10 text-[#C2410C]'
                      : 'text-[#44403C] hover:bg-black/[0.04] hover:text-[#141413]'
                  }`}
                >
                  {route.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
