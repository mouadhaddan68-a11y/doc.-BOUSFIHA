import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function FloatingWhatsApp() {
  const { t } = useLanguage();

  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden lg:inline-flex items-center gap-2.5 fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-[#14202b] text-[#F7F3EE] border border-[#B8956A]/40 shadow-lg hover:bg-[#1E3040] transition-transform duration-200 hover:-translate-y-0.5 text-sm font-medium whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
      <span>{t.floatingWhatsapp}</span>
    </a>
  );
}
