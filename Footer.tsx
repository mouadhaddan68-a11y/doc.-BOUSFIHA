import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { serviceCategories } from '../data/services';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { lang, t } = useLanguage();
  const hasSocials =
    Boolean(siteConfig.socials.instagram) ||
    Boolean(siteConfig.socials.facebook) ||
    Boolean(siteConfig.socials.youtube) ||
    Boolean(siteConfig.socials.tiktok) ||
    Boolean(siteConfig.socials.linkedin);

  return (
    <footer className="bg-[#14202b] text-[#F7F3EE] pt-16 pb-24 lg:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Served Areas */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src="/logo.svg" alt={`Logo ${siteConfig.doctorName}`} className="w-10 h-10 rounded-lg" />
              <span className="font-serif text-2xl font-semibold text-[#F7F3EE]">
                {siteConfig.doctorName}
              </span>
            </Link>
            <p className="text-sm text-[#F7F3EE]/80 leading-relaxed">
              {lang === 'en' ? siteConfig.specialtyLineEn : siteConfig.specialtyLine}.
            </p>
            <div className="text-xs text-[#F7F3EE]/70 space-y-1">
              <p className="font-medium text-[#B8956A]">{t.footer.servedAreasLabel}</p>
              <p>{siteConfig.contact.servedAreas}</p>
            </div>
            {hasSocials && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-[#F7F3EE]/80">
                {siteConfig.socials.instagram && (
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B8956A] transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {siteConfig.socials.facebook && (
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B8956A] transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {siteConfig.socials.youtube && (
                  <a
                    href={siteConfig.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B8956A] transition-colors"
                  >
                    YouTube
                  </a>
                )}
                {siteConfig.socials.tiktok && (
                  <a
                    href={siteConfig.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B8956A] transition-colors"
                  >
                    TikTok
                  </a>
                )}
                {siteConfig.socials.linkedin && (
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B8956A] transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F7F3EE] mb-4">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3EE]/80">
              <li>
                <Link to="/" className="hover:text-[#B8956A] transition-colors">
                  {lang === 'en' ? 'Home' : 'Accueil'}
                </Link>
              </li>
              <li>
                <Link to="/le-cabinet" className="hover:text-[#B8956A] transition-colors">
                  {t.nav.clinic}
                </Link>
              </li>
              <li>
                <Link to="/dr-reda-bousfiha" className="hover:text-[#B8956A] transition-colors">
                  {siteConfig.doctorName}
                </Link>
              </li>
              <li>
                <Link to="/soins" className="hover:text-[#B8956A] transition-colors">
                  {t.nav.allCare}
                </Link>
              </li>
              {siteConfig.features.showBeforeAfter && (
                <li>
                  <Link to="/avant-apres" className="hover:text-[#B8956A] transition-colors">
                    {t.nav.beforeAfter}
                  </Link>
                </li>
              )}
              <li>
                <Link to="/contact" className="hover:text-[#B8956A] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Nos Soins */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F7F3EE] mb-4">
              {t.footer.careTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3EE]/80">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/soins#${cat.id}`}
                    className="hover:text-[#B8956A] transition-colors"
                  >
                    {lang === 'en' ? cat.titleEn : cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-3 text-sm text-[#F7F3EE]/80">
            <h3 className="font-serif text-lg font-semibold text-[#F7F3EE] mb-4">
              {t.footer.contactTitle}
            </h3>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#B8956A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {siteConfig.contact.address} · {siteConfig.contact.city}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#B8956A] shrink-0" aria-hidden="true" />
              <a
                href={siteConfig.contact.phoneHref}
                className="hover:text-[#B8956A] transition-colors tabular-nums"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <span className="text-[#F7F3EE]/30" aria-hidden="true">/</span>
              <a
                href={siteConfig.contact.phone2Href}
                className="hover:text-[#B8956A] transition-colors tabular-nums"
              >
                {siteConfig.contact.phone2Display}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#B8956A] shrink-0" aria-hidden="true" />
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#B8956A] transition-colors"
              >
                WhatsApp
              </a>
            </p>
            {siteConfig.contact.email && (
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B8956A] shrink-0" aria-hidden="true" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#B8956A] transition-colors">
                  {siteConfig.contact.email}
                </a>
              </p>
            )}
            <div className="pt-2 space-y-1 text-xs text-[#F7F3EE]/70">
              <p className="flex items-center gap-1.5 text-[#B8956A] font-medium">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.contact.hoursLabel}</span>
              </p>
              {siteConfig.contact.hours.map((row) => (
                <p key={row.day}>
                  {lang === 'en' ? row.dayEn : row.day} : {row.time}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Medical Disclaimer */}
        <div className="pt-8 flex flex-col gap-4 text-xs text-[#F7F3EE]/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p>
              © {new Date().getFullYear()} {siteConfig.doctorName}.{' '}
              {lang === 'en' ? 'All rights reserved.' : 'Tous droits réservés.'}
            </p>
            <Link
              to="/mentions-legales"
              className="underline underline-offset-4 hover:text-[#B8956A] transition-colors"
            >
              {t.footer.legalLink}
            </Link>
          </div>
          <p className="text-[#F7F3EE]/75 leading-relaxed border-t border-white/10 pt-4">
            {t.footer.medicalWarning}
          </p>
        </div>
      </div>
    </footer>
  );
}
