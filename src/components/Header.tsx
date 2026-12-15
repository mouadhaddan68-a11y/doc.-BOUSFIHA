import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { serviceCategories, getServicesByCategory } from '../data/services';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCareOpen, setMobileCareOpen] = useState(false);
  const megaContainerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileCareOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        megaContainerRef.current &&
        !megaContainerRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const openMega = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (!megaOpen) {
      hoverOpenedAtRef.current = Date.now();
    }
    setMegaOpen(true);
  };

  const handleMegaButtonClick = () => {
    if (!megaOpen) {
      setMegaOpen(true);
      return;
    }
    // If hover just opened it on pointer arrival, keep it open on click
    if (Date.now() - hoverOpenedAtRef.current < 450) {
      setMegaOpen(true);
      return;
    }
    setMegaOpen(false);
  };

  const scheduleCloseMega = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 150);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 underline-offset-8 ${
      active
        ? 'underline decoration-[#B8956A] decoration-2'
        : 'hover:underline hover:decoration-[#B8956A]/70'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-[#14202b]/95 backdrop-blur-md text-[#F7F3EE] border-white/10 shadow-sm'
          : 'bg-[#F7F3EE]/95 backdrop-blur-sm text-[#14202b] border-[#14202b]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:rounded-md"
        >
          <img
            src="/logo.svg"
            alt={`Logo ${siteConfig.doctorName}`}
            className="w-9 h-9 rounded-lg shrink-0"
          />
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight">
            {siteConfig.doctorName}
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-6"
        >
          <div
            ref={megaContainerRef}
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-haspopup="true"
              onClick={handleMegaButtonClick}
              className={`inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 py-2 cursor-pointer transition-colors ${
                location.pathname.startsWith('/soins')
                  ? 'underline decoration-[#B8956A] decoration-2 underline-offset-8'
                  : ''
              }`}
            >
              <span>{t.nav.care}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {megaOpen && (
              <div
                onMouseEnter={openMega}
                onMouseLeave={scheduleCloseMega}
                className="fixed left-0 right-0 top-16 lg:top-20 z-50 bg-[#FCFBF9] text-[#14202b] border-b border-[#14202b]/10 shadow-xl"
              >
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                  <div className="grid grid-cols-4 gap-8">
                    {serviceCategories.map((category) => {
                      const items = getServicesByCategory(category.id);
                      return (
                        <div key={category.id} className="space-y-3">
                          <Link
                            to={`/soins#${category.id}`}
                            className="block pb-2 border-b border-[#14202b]/10 group"
                          >
                            <p className="font-serif text-lg font-semibold text-[#14202b] group-hover:text-[#8C6A40] transition-colors">
                              {lang === 'en' ? category.titleEn : category.title}
                            </p>
                            <p className="text-xs text-[#14202b]/65 mt-0.5 line-clamp-1">
                              {lang === 'en' ? category.taglineEn : category.tagline}
                            </p>
                          </Link>
                          <ul className="space-y-2.5">
                            {items.map((item) => (
                              <li key={item.slug}>
                                <Link
                                  to={`/soins/${item.slug}`}
                                  className="block group"
                                >
                                  <span className="block text-sm font-medium text-[#14202b] group-hover:text-[#8C6A40] transition-colors">
                                    {item.shortTitle}
                                  </span>
                                  <span className="block text-xs text-[#14202b]/65 leading-snug mt-0.5">
                                    {item.shortPhrase}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#14202b]/10 flex items-center justify-between">
                    <span className="text-xs text-[#14202b]/65">
                      {siteConfig.specialtyLine}
                    </span>
                    <Link
                      to="/soins"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#14202b] hover:text-[#8C6A40] transition-colors"
                    >
                      <span>{t.nav.allCare}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/le-cabinet" className={navLinkClass(location.pathname === '/le-cabinet')}>
            {t.nav.clinic}
          </Link>

          <Link
            to="/dr-reda-bousfiha"
            className={navLinkClass(location.pathname === '/dr-reda-bousfiha')}
          >
            {t.nav.doctor}
          </Link>

          {siteConfig.features.showBeforeAfter && (
            <Link
              to="/avant-apres"
              className={navLinkClass(location.pathname === '/avant-apres')}
            >
              {t.nav.beforeAfter}
            </Link>
          )}

          <Link to="/contact" className={navLinkClass(location.pathname === '/contact')}>
            {t.nav.contact}
          </Link>
        </nav>

        {/* Zone 3: Language, Phone & Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'fr' ? 'Switch language to English' : 'Passer en français'}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled
                ? 'border-white/25 text-[#F7F3EE] hover:bg-white/10'
                : 'border-[#14202b]/20 text-[#14202b] hover:bg-[#14202b]/5'
            }`}
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>

          <a
            href={siteConfig.contact.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 tabular-nums hover:opacity-80 transition-opacity"
          >
            <Phone className="w-3.5 h-3.5 text-[#B8956A]" aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>

          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              scrolled
                ? 'bg-[#B8956A] text-[#14202b] hover:bg-[#C9A77C]'
                : 'bg-[#14202b] text-[#F7F3EE] hover:bg-[#1E3040]'
            }`}
          >
            {t.nav.book}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-current/15 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Accordion Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FCFBF9] text-[#14202b] border-t border-[#14202b]/10 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Menu mobile" className="px-4 py-5 space-y-2">
            <div className="border-b border-[#14202b]/10 pb-2">
              <button
                type="button"
                aria-expanded={mobileCareOpen}
                onClick={() => setMobileCareOpen((prev) => !prev)}
                className="w-full flex items-center justify-between py-2.5 text-base font-medium text-left cursor-pointer"
              >
                <span>{t.nav.care}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileCareOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileCareOpen && (
                <div className="pl-3 pb-3 space-y-4">
                  <Link
                    to="/soins"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C6A40]"
                  >
                    <span>{t.nav.allCare}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  {serviceCategories.map((cat) => (
                    <div key={cat.id} className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#14202b]/60">
                        {lang === 'en' ? cat.titleEn : cat.title}
                      </p>
                      <ul className="space-y-1">
                        {getServicesByCategory(cat.id).map((item) => (
                          <li key={item.slug}>
                            <Link
                              to={`/soins/${item.slug}`}
                              className="block py-1.5 text-sm text-[#14202b] hover:text-[#8C6A40]"
                            >
                              {item.shortTitle}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/le-cabinet"
              className="block py-2.5 text-base font-medium border-b border-[#14202b]/10"
            >
              {t.nav.clinic}
            </Link>
            <Link
              to="/dr-reda-bousfiha"
              className="block py-2.5 text-base font-medium border-b border-[#14202b]/10"
            >
              {t.nav.doctor}
            </Link>
            {siteConfig.features.showBeforeAfter && (
              <Link
                to="/avant-apres"
                className="block py-2.5 text-base font-medium border-b border-[#14202b]/10"
              >
                {t.nav.beforeAfter}
              </Link>
            )}
            <Link
              to="/contact"
              className="block py-2.5 text-base font-medium border-b border-[#14202b]/10"
            >
              {t.nav.contact}
            </Link>

            <div className="pt-3 flex flex-col gap-2.5">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-[#14202b]/20 text-sm font-medium tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center py-3 px-4 rounded-lg bg-[#14202b] text-[#F7F3EE] text-sm font-medium"
              >
                {t.nav.book}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
