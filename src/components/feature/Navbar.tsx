import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface NavChild {
  label: string;
  path: string;
}

type NavItem =
  | { label: string; href: string; path?: never; children?: NavChild[] }
  | { label: string; path: string; href?: never; children?: never };

const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  {
    label: 'Services',
    href: '#services',
    children: [
      { label: 'Paver Patios', path: '/paver-patios' },
      { label: 'Retaining Walls', path: '/retaining-walls' },
      { label: 'Landscape Design', path: '/landscape-design' },
    ],
  },
  { label: 'Our Work', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Blog', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/${href}`);
    }
  };

  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0f1d3a] shadow-[0_2px_20px_rgba(0,0,0,0.3)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={goHome}
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <img
              src="https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp"
              alt="RMS Logo"
              className="h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <div className="text-white leading-none font-heading font-bold text-sm tracking-wider">
                RMS LANDSCAPING
              </div>
              <div className="text-[#e07b1a] leading-none font-heading font-bold text-xs tracking-wider mt-0.5">
                &amp; CONSTRUCTION
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              'path' in item ? (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/90 hover:text-[#e07b1a] px-4 py-2 transition-colors duration-150 text-sm font-heading uppercase tracking-wider whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ) : item.children && item.children.length > 0 ? (
                <div key={item.href} className="relative group">
                  <a
                    href={item.href}
                    onClick={(e) => goToSection(e, item.href)}
                    className="flex items-center gap-1 text-white/90 hover:text-[#e07b1a] px-4 py-2 transition-colors duration-150 text-sm font-heading uppercase tracking-wider whitespace-nowrap cursor-pointer"
                  >
                    {item.label}
                    <i className="ri-arrow-down-s-line text-base w-4 h-4 flex items-center justify-center" />
                  </a>
                  <div className="absolute left-0 top-full pt-1 hidden group-hover:block min-w-[210px]">
                    <div className="bg-[#0f1d3a] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.4)] py-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-3 text-white/90 hover:text-[#e07b1a] hover:bg-white/5 transition-colors duration-150 text-sm font-heading uppercase tracking-wider whitespace-nowrap"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => goToSection(e, item.href)}
                  className="text-white/90 hover:text-[#e07b1a] px-4 py-2 transition-colors duration-150 text-sm font-heading uppercase tracking-wider whitespace-nowrap"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href="tel:3347696576"
              className="hidden lg:flex items-center gap-2 text-white hover:text-[#e07b1a] transition-colors duration-150 text-sm font-heading tracking-wider whitespace-nowrap"
            >
              <i className="ri-phone-line text-[#e07b1a] w-4 h-4 flex items-center justify-center" />
              (334) 769-6576
            </a>
            <a
              href="#contact"
              onClick={(e) => goToSection(e, '#contact')}
              className="btn-primary hidden sm:inline-flex text-xs py-2.5 px-5"
            >
              FREE ESTIMATE
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2 transition-colors hover:bg-white/10"
              aria-label="Toggle menu"
            >
              <i className={`ri-${mobileOpen ? 'close' : 'menu'}-line text-xl w-6 h-6 flex items-center justify-center`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[680px]' : 'max-h-0'
        }`}
      >
        <div className="bg-[#0f1d3a] border-t border-white/10 px-4 py-4 flex flex-col gap-1">
          {navItems.map((item) =>
            'path' in item ? (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="text-white/90 hover:text-[#e07b1a] py-3 px-2 border-b border-white/10 transition-colors duration-150 text-sm font-heading uppercase tracking-wider"
              >
                {item.label}
              </Link>
            ) : item.children && item.children.length > 0 ? (
              <div key={item.href} className="border-b border-white/10">
                <a
                  href={item.href}
                  onClick={(e) => goToSection(e, item.href)}
                  className="block text-white/90 hover:text-[#e07b1a] py-3 px-2 transition-colors duration-150 text-sm font-heading uppercase tracking-wider"
                >
                  {item.label}
                </a>
                {item.children.map((child) => (
                  <Link
                    key={child.path}
                    to={child.path}
                    onClick={() => setMobileOpen(false)}
                    className="block text-white/70 hover:text-[#e07b1a] py-3 pl-6 pr-2 border-t border-white/5 transition-colors duration-150 text-sm font-heading uppercase tracking-wider"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => goToSection(e, item.href)}
                className="text-white/90 hover:text-[#e07b1a] py-3 px-2 border-b border-white/10 transition-colors duration-150 text-sm font-heading uppercase tracking-wider"
              >
                {item.label}
              </a>
            )
          )}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="tel:3347696576"
              className="flex items-center gap-2 text-white text-sm font-heading tracking-wider"
            >
              <i className="ri-phone-line text-[#e07b1a] w-4 h-4 flex items-center justify-center" />
              (334) 769-6576
            </a>
            <a
              href="#contact"
              onClick={(e) => goToSection(e, '#contact')}
              className="btn-primary text-center justify-center text-xs"
            >
              FREE ESTIMATE
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}