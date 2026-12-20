import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Stethoscope,
  Star,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { siteImages } from '../data/images';
import { serviceCategories, getServicesByCategory } from '../data/services';
import { useLanguage } from '../context/LanguageContext';
import { PageSeo } from '../components/PageSeo';
import { Reveal } from '../components/Reveal';
import { ResilientImage } from '../components/ResilientImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ContactSection } from '../components/ContactSection';
import { hasConfiguredStats } from '../utils/whatsapp';

const heroSlides = [
  {
    src: siteImages.heroPrimary.src,
    altFr: siteImages.heroPrimary.altFr,
    altEn: siteImages.heroPrimary.altEn,
    captionFr: 'Un cadre médical pensé pour votre confort',
    captionEn: 'A medical setting designed for your comfort',
  },
  {
    src: siteImages.heroSecondaryTop.src,
    altFr: siteImages.heroSecondaryTop.altFr,
    altEn: siteImages.heroSecondaryTop.altEn,
    captionFr: 'Une consultation fondée sur l’écoute',
    captionEn: 'Consultations built around listening',
  },
  {
    src: siteImages.heroSecondaryBottom.src,
    altFr: siteImages.heroSecondaryBottom.altFr,
    altEn: siteImages.heroSecondaryBottom.altEn,
    captionFr: 'Des espaces dédiés à votre accompagnement',
    captionEn: 'Dedicated spaces for your care',
  },
  {
    src: siteImages.heroArchitectural.src,
    altFr: siteImages.heroArchitectural.altFr,
    altEn: siteImages.heroArchitectural.altEn,
    captionFr: 'Un accueil discret et chaleureux',
    captionEn: 'A warm and discreet welcome',
  },
] as const;

export function HomePage() {
  const { lang, t } = useLanguage();
  const [openFaqId, setOpenFaqId] = useState<string | null>(siteConfig.faq[0]?.id ?? null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [hasTreatmentVideo, setHasTreatmentVideo] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/videos/detatouage-sourcils.mp4', { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        const contentType = (response.headers.get('content-type') ?? '').toLowerCase();
        if (active) setHasTreatmentVideo(response.ok && contentType.includes('video/mp4'));
      })
      .catch(() => {
        if (active) setHasTreatmentVideo(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const activeHeroSlide = heroSlides[heroIndex] ?? heroSlides[0];

  const showReviews =
    siteConfig.features.showReviews && siteConfig.reviews.length > 0;
  const showStats = hasConfiguredStats(
    siteConfig.stats,
    siteConfig.features.showStats,
  );
  const showBeforeAfter =
    siteConfig.features.showBeforeAfter &&
    siteConfig.beforeAfterItems.length > 0;

  const advantageIcons = [
    HeartHandshake,
    ShieldCheck,
    Sparkles,
    Stethoscope,
  ];

  const activeReview = siteConfig.reviews[reviewIndex];

  return (
    <>
      <PageSeo
        title={
          lang === 'en'
            ? 'Dr. Reda Bousfiha — General Medicine, Aesthetic Medicine, Lasers & Addictology'
            : 'Dr Reda Bousfiha — Médecine générale, esthétique, lasers & addictologie'
        }
        description={
          lang === 'en'
            ? 'Medical clinic of Dr. Reda Bousfiha: family medicine, measured aesthetic medicine, medical lasers, and confidential addictology care.'
            : 'Cabinet médical du Dr Reda Bousfiha : médecine générale, médecine esthétique, lasers médicaux et accompagnement en addictologie sur rendez-vous.'
        }
        path="/"
      />

      {/* 1. HERO — accueil éditorial avec galerie dynamique */}
      <section className="relative isolate overflow-hidden bg-[#F7F3EE] pt-8 pb-14 lg:pt-14 lg:pb-20">
        <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[#DDE7E0]/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#B8956A]/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B8956A]/35 bg-[#FCFBF9] px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A40]">
                <span className="h-2 w-2 rounded-full bg-[#8C6A40]" aria-hidden="true" />
                {t.home.heroKicker}
              </div>

              <div className="space-y-5">
                <h1 className="font-serif text-[2.65rem] sm:text-5xl lg:text-[3.65rem] leading-[1.04] font-medium tracking-tight text-[#14202b]">
                  {t.home.heroTitlePrefix}{' '}
                  <span className="italic text-[#8C6A40]">{t.home.heroTitleAccent}</span>
                  <span className="text-[#14202b]">.</span>
                </h1>
                <p className="text-base sm:text-lg text-[#14202b]/75 leading-[1.85] max-w-xl">
                  {t.home.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                <a
                  href="#rendez-vous"
                  className="group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#14202b] text-[#F7F3EE] text-sm font-semibold shadow-lg shadow-[#14202b]/10 hover:bg-[#26394a] hover:-translate-y-0.5 transition-all"
                >
                  <span>{t.home.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#B8956A] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl border border-[#14202b]/15 bg-[#FCFBF9] text-[#14202b] text-sm font-semibold hover:border-[#8C6A40]/60 hover:bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                  <span>{t.home.heroSecondaryCta}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#14202b]/10 pt-5 text-xs sm:text-sm text-[#14202b]/65">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                  {lang === 'en' ? 'Medical confidentiality' : 'Confidentialité médicale'}
                </span>
                <span className="inline-flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                  {lang === 'en' ? 'Attentive support' : 'Accompagnement attentif'}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-[390px] sm:h-[500px] lg:h-[570px] overflow-hidden rounded-[26px] sm:rounded-[32px] border border-[#14202b]/10 bg-[#DDE7E0] shadow-2xl shadow-[#14202b]/10">
                {heroSlides.map((slide, index) => (
                  <div
                    key={slide.src}
                    aria-hidden={index !== heroIndex}
                    className={'absolute inset-0 transition-opacity duration-1000 ease-in-out ' + (index === heroIndex ? 'opacity-100' : 'opacity-0')}
                  >
                    <ResilientImage
                      src={slide.src}
                      alt={index === heroIndex ? (lang === 'en' ? slide.altEn : slide.altFr) : ''}
                      className="h-full w-full object-cover"
                      eager={index === 0}
                    />
                  </div>
                ))}

                <div className="absolute inset-0 bg-gradient-to-t from-[#101c27]/80 via-[#101c27]/10 to-[#101c27]/5" />

                <div className="absolute left-5 top-5 sm:left-7 sm:top-7 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14202b] shadow-sm backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8C6A40]" aria-hidden="true" />
                  {lang === 'en' ? 'Medical practice' : 'Cabinet médical'}
                </div>

                <div className="absolute right-5 top-5 sm:right-7 sm:top-7 rounded-full border border-white/30 bg-[#14202b]/35 px-3 py-2 text-[11px] font-semibold tracking-[0.16em] text-white backdrop-blur">
                  {String(heroIndex + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
                </div>

                <div className="absolute bottom-0 left-0 right-0 flex flex-col sm:flex-row sm:items-end justify-between gap-5 p-5 sm:p-7">
                  <div className="max-w-md text-white">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white/70 mb-2">
                      {lang === 'en' ? 'Dr Reda Bousfiha' : 'Dr Reda Bousfiha'}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-tight">
                      {lang === 'en' ? 'Care that begins with listening.' : 'Une médecine qui commence par l’écoute.'}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-white/80">
                      {lang === 'en' ? activeHeroSlide.captionEn : activeHeroSlide.captionFr}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => setHeroIndex((current) => (current - 1 + heroSlides.length) % heroSlides.length)}
                      aria-label={lang === 'en' ? 'Previous image' : 'Image précédente'}
                      className="h-10 w-10 rounded-full border border-white/35 bg-white/10 text-white flex items-center justify-center backdrop-blur hover:bg-white/25 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <div className="flex items-center gap-1.5 px-1" aria-label={lang === 'en' ? 'Gallery images' : 'Images de la galerie'}>
                      {heroSlides.map((slide, index) => (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setHeroIndex(index)}
                          aria-label={lang === 'en' ? 'Show image ' + (index + 1) : 'Afficher l’image ' + (index + 1)}
                          aria-pressed={heroIndex === index}
                          className={'h-2 rounded-full transition-all ' + (heroIndex === index ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white/85')}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setHeroIndex((current) => (current + 1) % heroSlides.length)}
                      aria-label={lang === 'en' ? 'Next image' : 'Image suivante'}
                      className="h-10 w-10 rounded-full border border-white/35 bg-white/10 text-white flex items-center justify-center backdrop-blur hover:bg-white/25 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mt-4">
                {[
                  lang === 'en' ? 'General medicine' : 'Médecine générale',
                  lang === 'en' ? 'Aesthetic medicine' : 'Médecine esthétique',
                  lang === 'en' ? 'Lasers & addictology' : 'Lasers & addictologie',
                ].map((label) => (
                  <div key={label} className="min-h-[58px] rounded-xl border border-[#14202b]/10 bg-[#FCFBF9]/85 px-2 sm:px-4 py-3 flex items-center justify-center text-center text-[10px] sm:text-xs font-semibold leading-snug text-[#14202b]/75">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BANDEAU DE 4 ATOUTS */}
      <section className="py-12 bg-[#DDE7E0]/65 border-y border-[#14202b]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {t.home.advantages.map((item, idx) => {
              const Icon = advantageIcons[idx] ?? ShieldCheck;
              return (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <div className="h-full bg-[#FCFBF9]/90 rounded-2xl border border-[#14202b]/10 p-6 space-y-2.5">
                    <Icon className="w-5 h-5 text-[#8C6A40]" aria-hidden="true" />
                    <h2 className="font-serif text-xl font-semibold text-[#14202b]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#14202b]/75 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {hasTreatmentVideo && (
        {/* 3. VIDÉO DU CABINET — DÉTATOUAGE DES SOURCILS */}
        <section className="py-16 lg:py-20 bg-[#FCFBF9] border-b border-[#14202b]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A40]">
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  {lang === 'en' ? 'A look inside the practice' : 'Au cœur du cabinet'}
                </p>
                <div className="space-y-4">
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-[#14202b]">
                    {lang === 'en' ? 'Brow tattoo removal' : 'Le détatouage des sourcils'}
                    <span className="block italic text-[#8C6A40]">
                      {lang === 'en' ? 'in pictures' : 'en images'}
                    </span>
                  </h2>
                  <p className="max-w-2xl text-base sm:text-lg text-[#14202b]/75 leading-relaxed">
                    {lang === 'en'
                      ? 'Watch a short excerpt of a brow tattoo removal treatment at Dr Bousfiha’s practice. Every treatment is discussed and assessed during an individual consultation.'
                      : 'Découvrez un aperçu vidéo d’un soin de détatouage des sourcils au cabinet du Dr Bousfiha. Chaque prise en charge est discutée et évaluée lors d’une consultation individuelle.'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#14202b]/10 bg-[#F7F3EE] px-4 py-2 text-xs font-medium text-[#14202b]/75">
                    <ShieldCheck className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                    {lang === 'en' ? 'Individual assessment' : 'Évaluation individuelle'}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#14202b]/10 bg-[#F7F3EE] px-4 py-2 text-xs font-medium text-[#14202b]/75">
                    <Stethoscope className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                    {lang === 'en' ? 'Medical practice' : 'Cabinet médical'}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#14202b]/55">
                  {lang === 'en'
                    ? 'The video shows an example of a procedure; suitability and expected results vary from person to person.'
                    : 'La vidéo présente un exemple de soin ; l’indication et les résultats attendus varient selon chaque personne.'}
                </p>
              </div>
  
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-[360px] rounded-[28px] overflow-hidden border border-[#14202b]/10 bg-[#14202b] shadow-2xl shadow-[#14202b]/15">
                  <div className="flex items-center justify-between px-5 py-3 bg-[#14202b] text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
                      {lang === 'en' ? 'Treatment video' : 'Vidéo du soin'}
                    </span>
                    <span className="text-[11px] text-white/55">18 s</span>
                  </div>
                  <video
                    className="block w-full aspect-[9/16] object-cover bg-black"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/images/detatuage-sourcils-poster.webp"
                    aria-label={lang === 'en' ? 'Brow tattoo removal treatment video' : 'Vidéo du soin de détatouage des sourcils'}
                  >
                    <source src="/videos/detatouage-sourcils.mp4" type="video/mp4" />
                    {lang === 'en'
                      ? 'Your browser does not support HTML video.'
                      : 'Votre navigateur ne prend pas en charge la vidéo HTML.'}
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        )}

      {/* 3. AVIS GOOGLE (conditionnel) */}
      {showReviews && activeReview && (
        <section className="py-16 lg:py-20 bg-[#F7F3EE]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40] mb-2">
                {t.home.reviewsKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#14202b]">
                {t.home.reviewsTitlePrefix}{' '}
                <span className="italic text-[#8C6A40]">{t.home.reviewsTitleAccent}</span>
              </h2>
            </div>

            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-8 sm:p-10 space-y-5">
              <div className="flex justify-center gap-1" aria-label={`${activeReview.rating} sur 5`}>
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#B8956A] text-[#B8956A]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="font-serif text-xl sm:text-2xl italic text-[#14202b] leading-relaxed">
                « {activeReview.comment} »
              </blockquote>
              <p className="text-xs text-[#14202b]/65">
                {activeReview.author} · {activeReview.date}
              </p>

              {siteConfig.reviews.length > 1 && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setReviewIndex((prev) =>
                        prev === 0 ? siteConfig.reviews.length - 1 : prev - 1,
                      )
                    }
                    aria-label="Avis précédent"
                    className="w-10 h-10 rounded-full border border-[#14202b]/15 flex items-center justify-center hover:bg-[#14202b]/5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setReviewIndex((prev) =>
                        prev === siteConfig.reviews.length - 1 ? 0 : prev + 1,
                      )
                    }
                    aria-label="Avis suivant"
                    className="w-10 h-10 rounded-full border border-[#14202b]/15 flex items-center justify-center hover:bg-[#14202b]/5 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. LE DOCTEUR */}
      <section className="py-16 lg:py-24 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] border border-[#14202b]/10 shadow-sm bg-[#EDE6DC]">
                  <ResilientImage
                    src={siteImages.doctorPortrait.src}
                    alt={
                      lang === 'en'
                        ? siteImages.doctorPortrait.altEn
                        : siteImages.doctorPortrait.altFr
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                    {t.home.doctorKicker}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#14202b]">
                    {t.home.doctorTitlePrefix}{' '}
                    <span className="italic text-[#8C6A40]">{t.home.doctorTitleAccent}</span>
                  </h2>
                  <p className="text-sm font-medium text-[#14202b]/70">
                    {t.home.doctorRole}
                  </p>
                </div>

                <p className="text-base text-[#14202b]/80 leading-relaxed max-w-2xl">
                  {lang === 'en' ? siteConfig.doctor.bioShortEn : siteConfig.doctor.bioShort}
                </p>

                <blockquote className="py-4 border-y border-[#14202b]/15 font-serif text-xl sm:text-2xl italic text-[#14202b] leading-snug max-w-2xl">
                  {lang === 'en' ? siteConfig.doctor.quoteEn : siteConfig.doctor.quote}
                </blockquote>

                {siteConfig.doctor.formations.length > 0 && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14202b]/65">
                      {lang === 'en'
                        ? 'Medical Background & Training'
                        : 'Formations & Diplômes'}
                    </p>
                    <ul className="space-y-2 text-sm text-[#14202b]/80">
                      {siteConfig.doctor.formations.map((formation) => (
                        <li key={formation} className="flex items-start gap-2.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#B8956A] shrink-0 mt-2"
                            aria-hidden="true"
                          />
                          <span>{formation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
  
                  )}

                <div className="pt-2">
                  <Link
                    to="/dr-reda-bousfiha"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#14202b] hover:text-[#8C6A40] transition-colors underline underline-offset-8 decoration-[#B8956A]"
                  >
                    <span>{t.home.doctorLink}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NOS SOINS (4 GRANDES CARTES) */}
      <section className="py-16 lg:py-24 bg-[#FCFBF9] border-y border-[#14202b]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                {t.home.careKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#14202b]">
                {t.home.careTitlePrefix}{' '}
                <span className="italic text-[#8C6A40]">{t.home.careTitleAccent}</span>
              </h2>
              <p className="text-base text-[#14202b]/75 leading-relaxed pt-1">
                {t.home.careSubtitle}
              </p>
            </div>
            <Link
              to="/soins"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#14202b] text-[#F7F3EE] text-sm font-semibold hover:bg-[#1E3040] transition-colors shrink-0 self-start md:self-auto"
            >
              <span>{t.home.careAllBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {serviceCategories.map((category, idx) => {
              const items = getServicesByCategory(category.id);
              const imgAsset = siteImages[category.imageKey];
              return (
                <Reveal key={category.id} delayMs={idx * 60}>
                  <article className="h-full bg-[#F7F3EE] rounded-2xl border border-[#14202b]/10 overflow-hidden flex flex-col">
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#14202b]/10">
                      <ResilientImage
                        src={imgAsset.src}
                        alt={lang === 'en' ? imgAsset.altEn : imgAsset.altFr}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                      <div className="space-y-2">
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14202b]">
                          {lang === 'en' ? category.titleEn : category.title}
                        </h3>
                        <p className="text-sm font-medium text-[#8C6A40]">
                          {lang === 'en' ? category.taglineEn : category.tagline}
                        </p>
                        <p className="text-sm text-[#14202b]/75 leading-relaxed">
                          {lang === 'en' ? category.descriptionEn : category.description}
                        </p>
                      </div>

                      <ul className="space-y-2 border-t border-[#14202b]/10 pt-4">
                        {items.map((item) => (
                          <li key={item.slug}>
                            <Link
                              to={`/soins/${item.slug}`}
                              className="group flex items-center justify-between gap-2 py-1 text-sm font-medium text-[#14202b] hover:text-[#8C6A40] transition-colors"
                            >
                              <span>{item.title}</span>
                              <ArrowRight
                                className="w-3.5 h-3.5 text-[#14202b]/40 group-hover:text-[#8C6A40] group-hover:translate-x-0.5 transition-all shrink-0"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BANDEAU DE CHIFFRES (masqué tant que rien n'est renseigné) */}
      {showStats && (
        <section className="py-12 bg-[#14202b] text-[#F7F3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {siteConfig.stats.map((stat) => (
              <div key={stat.id} className="space-y-1">
                <p className="font-serif text-4xl font-semibold text-[#B8956A] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm text-[#F7F3EE]/80">
                  {lang === 'en' ? stat.labelEn : stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. LE LASER MÉDICAL EN TOUTE SÉCURITÉ */}
      <section className="py-16 lg:py-24 bg-[#14202b] text-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8956A]">
              {t.home.laserKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F7F3EE]">
              {t.home.laserTitlePrefix}{' '}
              <span className="italic text-[#B8956A]">{t.home.laserTitleAccent}</span>
            </h2>
            <p className="text-base text-[#F7F3EE]/80 leading-relaxed">
              {t.home.laserSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.home.laserSteps.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 70}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 space-y-3">
                  <span className="font-serif text-3xl font-medium text-[#B8956A] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#F7F3EE]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#F7F3EE]/80 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. AVANT / APRÈS AVEC CURSEUR (masqué par défaut si features.showBeforeAfter est false) */}
      {showBeforeAfter && (
        <section className="py-16 lg:py-24 bg-[#F7F3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                {t.home.beforeAfterKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#14202b]">
                {t.home.beforeAfterTitlePrefix}{' '}
                <span className="italic text-[#8C6A40]">
                  {t.home.beforeAfterTitleAccent}
                </span>
              </h2>
              <p className="text-sm text-[#14202b]/70">{t.home.beforeAfterNote}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {siteConfig.beforeAfterItems.map((item) => (
                <BeforeAfterSlider
                  key={item.id}
                  item={item}
                  disclaimerNote={t.home.beforeAfterNote}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. VOTRE PARCOURS EN 4 ÉTAPES */}
      <section className="py-16 lg:py-24 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
              {t.home.journeyKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#14202b]">
              {t.home.journeyTitlePrefix}{' '}
              <span className="italic text-[#8C6A40]">{t.home.journeyTitleAccent}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.home.journeySteps.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 60}>
                <div className="h-full bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 space-y-3">
                  <span className="font-serif text-3xl font-medium text-[#8C6A40] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#14202b]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#14202b]/75 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LE CABINET (GALERIE DE 4 PHOTOS) */}
      <section className="py-16 lg:py-24 bg-[#DDE7E0]/45 border-y border-[#14202b]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                {t.home.cabinetKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#14202b]">
                {t.home.cabinetTitlePrefix}{' '}
                <span className="italic text-[#8C6A40]">{t.home.cabinetTitleAccent}</span>
              </h2>
              <p className="text-base text-[#14202b]/75 leading-relaxed">
                {t.home.cabinetSubtitle}
              </p>
            </div>
            <Link
              to="/le-cabinet"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14202b] hover:text-[#8C6A40] underline underline-offset-8 decoration-[#B8956A] shrink-0"
            >
              <span>{t.home.cabinetLink}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteImages.gallery.map((photo, idx) => (
              <Reveal key={photo.src} delayMs={idx * 60}>
                <figure className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={photo.src}
                      alt={lang === 'en' ? photo.altEn : photo.altFr}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-[#14202b]/75 font-medium">
                    {photo.captionFr}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ EN ACCORDÉON + CARTE AIDE */}
      <section className="py-16 lg:py-24 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                  {t.home.faqKicker}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#14202b]">
                  {t.home.faqTitlePrefix}{' '}
                  <span className="italic text-[#8C6A40]">{t.home.faqTitleAccent}</span>
                </h2>
              </div>

              <div className="bg-[#14202b] text-[#F7F3EE] rounded-2xl p-6 sm:p-7 space-y-4">
                <h3 className="font-serif text-2xl font-semibold">
                  {t.home.faqHelpTitle}
                </h3>
                <p className="text-sm text-[#F7F3EE]/80 leading-relaxed">
                  {t.home.faqHelpText}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FCFBF9] text-[#14202b] text-xs font-semibold hover:bg-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8C6A40]" aria-hidden="true" />
                    <span>{t.mobileBar.call}</span>
                  </a>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B8956A] text-[#14202b] text-xs font-semibold hover:bg-[#C9A77C] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {siteConfig.faq.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="bg-[#FCFBF9] rounded-xl border border-[#14202b]/10 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#14202b]/[0.02] transition-colors"
                    >
                      <span className="font-serif text-lg sm:text-xl font-semibold text-[#14202b]">
                        {lang === 'en' ? item.questionEn : item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8C6A40] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-6 pb-5 text-sm text-[#14202b]/80 leading-relaxed border-t border-[#14202b]/5 pt-3"
                      >
                        {lang === 'en' ? item.answerEn : item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. CONTACT & PRISE DE RENDEZ-VOUS */}
      <ContactSection />
    </>
  );
}
