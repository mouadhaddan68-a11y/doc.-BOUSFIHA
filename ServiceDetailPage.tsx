import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import {
  getCategoryById,
  getServiceBySlug,
  SERVICE_DISCLAIMER,
} from '../data/services';
import { siteImages } from '../data/images';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { PageSeo } from '../components/PageSeo';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { ContactSection } from '../components/ContactSection';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const service = getServiceBySlug(slug);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  if (!service) {
    return (
      <>
        <PageSeo
          title="Soin introuvable — Dr Reda Bousfiha"
          description="La fiche de soin demandée n’a pas été trouvée."
        />
        <section className="py-24 bg-[#F7F3EE]">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-5">
            <h1 className="font-serif text-4xl font-medium text-[#14202b]">
              Page de soin non trouvée
            </h1>
            <p className="text-base text-[#14202b]/75">
              Le soin que vous recherchez n’est pas disponible à cette adresse. Vous pouvez
              consulter l’ensemble des domaines de prise en charge du cabinet.
            </p>
            <Link
              to="/soins"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#14202b] text-[#F7F3EE] text-sm font-semibold"
            >
              <span>Voir tous les soins</span>
              <ArrowRight className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </>
    );
  }

  const category = getCategoryById(service.categoryId);
  const imageAsset = siteImages[service.imageKey];
  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageSeo
        title={`${service.title} — ${category.title} | ${siteConfig.doctorName}`}
        description={service.summary}
        path={`/soins/${service.slug}`}
      />

      {lang === 'en' && (
        <div className="bg-[#DDE7E0]/75 border-b border-[#14202b]/10 py-2.5 px-4 text-center text-xs text-[#14202b]">
          {t.carePageNoticeEn}
        </div>
      )}

      {/* Breadcrumb + Hero */}
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Fil d'Ariane" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#14202b]/65">
            <Link to="/" className="hover:text-[#14202b] transition-colors">
              Accueil
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link to="/soins" className="hover:text-[#14202b] transition-colors">
              Soins
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              to={`/soins#${category.id}`}
              className="hover:text-[#14202b] transition-colors"
            >
              {category.title}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#14202b] font-medium">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                {category.title}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#14202b] leading-[1.1]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#14202b]/80 leading-relaxed max-w-2xl">
                {service.summary}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#rendez-vous"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#14202b] text-[#F7F3EE] text-sm font-semibold hover:bg-[#1E3040] transition-colors"
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowRight className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#14202b]/25 bg-[#FCFBF9] text-[#14202b] text-sm font-semibold hover:border-[#14202b] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                  <span>Écrire sur WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#14202b]/10 shadow-sm">
                <ResilientImage
                  src={imageAsset.src}
                  alt={imageAsset.altFr}
                  className="w-full h-full object-cover"
                  eager
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.video && (
        <section className="py-14 lg:py-16 bg-[#F7F3EE]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <Reveal direction="left" className="md:col-span-5">
                <div className="mx-auto w-full max-w-[18rem] sm:max-w-xs rounded-2xl overflow-hidden aspect-[9/16] border border-[#14202b]/10 shadow-sm bg-black">
                  <video
                    className="h-full w-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                    poster={service.video.poster}
                    aria-label={service.video.title}
                  >
                    <source src={service.video.src} type="video/mp4" />
                  </video>
                </div>
              </Reveal>
              <Reveal direction="right" className="md:col-span-7">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                    {lang === 'en' ? 'In video' : 'En vidéo'}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#14202b]">{service.video.title}</h2>
                  <p className="text-[#14202b]/80 leading-[1.8]">{service.video.caption}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {service.slug === 'detatouage-laser' && (
        <section className="py-10 bg-[#F7F3EE]">
          <div className="max-w-sm mx-auto px-4">
            <video
              src="/videos/detatouage-laser-bras.mp4"
              poster="/images/detatouage-laser-bras.jpg"
              aria-label={lang === 'en' ? 'Laser tattoo removal on the arm' : 'Détatouage laser sur le bras'}
              controls
              playsInline
              preload="none"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </section>
      )}

      {/* Main Content Sections */}
      <section className="py-14 lg:py-20 bg-[#FCFBF9] border-y border-[#14202b]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* En quoi consiste ce soin ? */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#14202b]">
                En quoi consiste ce <span className="italic text-[#8C6A40]">soin</span> ?
              </h2>
            </div>
            <div className="md:col-span-8 space-y-4 text-base text-[#14202b]/80 leading-relaxed">
              {service.whatIsIt.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Pour qui ? */}
          <div className="pt-10 border-t border-[#14202b]/10 grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#14202b]">
                Pour <span className="italic text-[#8C6A40]">qui</span> ?
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="space-y-3 text-base text-[#14202b]/80 leading-relaxed">
                {service.forWho.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#B8956A] shrink-0 mt-2.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Comment se déroule le soin ? */}
          <div className="pt-10 border-t border-[#14202b]/10 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#14202b]">
              Comment se déroule le <span className="italic text-[#8C6A40]">soin</span> ?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.steps.map((step, index) => (
                <div
                  key={step.title}
                  className="bg-[#F7F3EE] rounded-2xl border border-[#14202b]/10 p-6 space-y-2.5"
                >
                  <span className="font-serif text-2xl font-medium text-[#8C6A40] tabular-nums">
                    0{index + 1}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#14202b]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#14202b]/75 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Précautions et contre-indications */}
          <div className="pt-10 border-t border-[#14202b]/10">
            <div className="bg-[#DDE7E0]/45 rounded-2xl border border-[#14202b]/10 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-5 h-5 text-[#8C6A40] shrink-0" aria-hidden="true" />
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#14202b]">
                  Précautions et contre-indications (évaluées en consultation)
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#14202b]/85 leading-relaxed">
                {service.precautions.map((precaution) => (
                  <li key={precaution} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#14202b]/60 shrink-0 mt-2.5"
                      aria-hidden="true"
                    />
                    <span>{precaution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Questions fréquentes sur ce soin */}
          <div className="pt-10 border-t border-[#14202b]/10 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#14202b]">
              Questions <span className="italic text-[#8C6A40]">fréquentes</span>
            </h2>
            <div className="space-y-3">
              {service.faq.map((faqItem, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faqItem.question}
                    className="bg-[#F7F3EE] rounded-xl border border-[#14202b]/10 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-lg sm:text-xl font-semibold text-[#14202b]">
                        {faqItem.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8C6A40] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#14202b]/80 leading-relaxed">
                        {faqItem.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA & Mandatory Disclaimer */}
          <div className="pt-10 border-t border-[#14202b]/10 space-y-6">
            <div className="bg-[#14202b] text-[#F7F3EE] rounded-2xl p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h3 className="font-serif text-2xl font-semibold">
                  Souhaitez-vous en discuter en consultation ?
                </h3>
                <p className="text-sm text-[#F7F3EE]/80">
                  Le Dr Reda Bousfiha vous reçoit sur rendez-vous au cabinet.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FCFBF9] text-[#14202b] text-xs sm:text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B8956A] text-[#14202b] text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <p className="text-xs text-[#14202b]/70 italic">{SERVICE_DISCLAIMER}</p>
          </div>
        </div>
      </section>

      {/* Soins associés */}
      {relatedServices.length > 0 && (
        <section className="py-14 lg:py-16 bg-[#F7F3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#14202b]">
              Soins <span className="italic text-[#8C6A40]">associés</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/soins/${rel.slug}`}
                  className="group bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 flex flex-col justify-between hover:border-[#B8956A] transition-colors space-y-3"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl font-semibold text-[#14202b] group-hover:text-[#8C6A40]">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-[#14202b]/75">{rel.shortPhrase}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14202b]">
                    <span>Consulter la fiche</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C6A40]" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection key={service.slug} defaultService={service.title} />
    </>
  );
}
