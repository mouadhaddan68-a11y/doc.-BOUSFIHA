import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function MobileBottomBar() {
  const { t } = useLanguage();
  const location = useLocation();
  const rdvTarget = location.pathname === '/' ? '#rendez-vous' : '/contact#rendez-vous';

  return (
    <nav
      aria-label="Actions rapides mobiles"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#14202b] text-[#F7F3EE] border-t border-white/10 grid grid-cols-3 divide-x divide-white/10"
    >
      <a
        href={siteConfig.contact.phoneHref}
        className="flex items-center justify-center gap-1.5 text-xs font-medium hover:bg-white/5 transition-colors"
      >
        <Phone className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
        <span>{t.mobileBar.call}</span>
      </a>
      <a
        href={siteConfig.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 text-xs font-medium hover:bg-white/5 transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
        <span>{t.mobileBar.whatsapp}</span>
      </a>
      {location.pathname === '/' ? (
        <a
          href="#rendez-vous"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#B8956A] text-[#14202b]"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>{t.mobileBar.book}</span>
        </a>
      ) : (
        <Link
          to={rdvTarget}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#B8956A] text-[#14202b]"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>{t.mobileBar.book}</span>
        </Link>
      )}
    </nav>
  );
}
