import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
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
import { BeforeAfterGallery } from '../components/BeforeAfterGallery';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ContactSection } from '../components/ContactSection';
import { hasConfiguredStats } from '../utils/whatsapp';

const heroSlides = [
  {
    position: 'object-[center_35%]',
    src: siteImages.heroPrimary.src,
    altFr: siteImages.heroPrimary.altFr,
    altEn: siteImages.heroPrimary.altEn,
    captionFr: 'Un cadre médical pensé pour votre confort',
    captionEn: 'A medical setting designed for your comfort',
  },
  {
    position: 'object-center',
    src: siteImages.heroSecondaryTop.src,
    altFr: siteImages.heroSecondaryTop.altFr,
    altEn: siteImages.heroSecondaryTop.altEn,
    captionFr: 'Une consultation fondée sur l’écoute',
    captionEn: 'Consultations built around listening',
  },
  {
    position: 'object-[center_55%]',
    src: siteImages.heroSecondaryBottom.src,
    altFr: siteImages.heroSecondaryBottom.altFr,
    altEn: siteImages.heroSecondaryBottom.altEn,
    captionFr: 'Des espaces dédiés à votre accompagnement',
    captionEn: 'Dedicated spaces for your care',
  },
  {
    position: 'object-[center_40%]',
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
  const reviewsRef = useRef<HTMLDivElement>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const heroMediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const node = heroMediaRef.current;
        if (node && window.scrollY < window.innerHeight * 1.2) {
          node.style.transform = 'translate3d(0,' + Math.round(window.scrollY * 0.22) + 'px,0)';
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 5600);
    return () => window.clearInterval(timer);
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

  const scrollReviews = (direction: 1 | -1) => {
    const node = reviewsRef.current;
    if (!node) return;
    node.scrollBy({ left: direction * (node.clientWidth * 0.8), behavior: 'smooth' });
  };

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

      {/* 1. HERO — plein écran, photos dynamiques en fond */}
      <section className="relative isolate overflow-hidden bg-[#101c27] text-white min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)] flex flex-col">
        <div ref={heroMediaRef} className="absolute inset-x-0 -top-10 -bottom-10 -z-10 will-change-transform">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.src}
              aria-hidden={index !== heroIndex}
              className={'absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ' + (index === heroIndex ? 'opacity-100' : 'opacity-0')}
            >
              <ResilientImage
                src={slide.src}
                alt={index === heroIndex ? (lang === 'en' ? slide.altEn : slide.altFr) : ''}
                className={'h-full w-full object-cover ' + slide.position + (index === heroIndex ? ' hero-zoom' : '')}
                eager={index === 0}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#101c27]/90 via-[#101c27]/60 to-[#101c27]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101c27]/80 via-transparent to-[#101c27]/30" />
        </div>

        <div className="relative flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl space-y-7">
            <div className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur" style={{ animationDelay: '100ms' }}>
              <span className="h-2 w-2 rounded-full bg-[#D9B98A]" aria-hidden="true" />
              {t.home.heroKicker}
            </div>

            <div className="space-y-5">
              <h1 className="hero-rise font-serif text-[2.65rem] sm:text-5xl lg:text-[3.65rem] leading-[1.04] font-medium tracking-tight text-white" style={{ animationDelay: '250ms' }}>
                {t.home.heroTitlePrefix}{' '}
                <span className="italic text-[#D9B98A]">{t.home.heroTitleAccent}</span>
                <span className="text-white">.</span>
              </h1>
              <p className="hero-rise text-base sm:text-lg text-white/85 leading-[1.85] max-w-xl" style={{ animationDelay: '400ms' }}>
                {t.home.heroSubtitle}
              </p>
            </div>

            <div className="hero-rise flex flex-col sm:flex-row flex-wrap gap-3 pt-1" style={{ animationDelay: '550ms' }}>
              <a
                href="#rendez-vous"
                className="group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#F7F3EE] text-[#14202b] text-sm font-semibold shadow-lg shadow-black/20 hover:bg-white hover:-translate-y-0.5 transition-all"
              >
                <span>{t.home.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#8C6A40] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl border border-white/40 bg-white/10 text-white text-sm font-semibold backdrop-blur hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D9B98A]" aria-hidden="true" />
                <span>{t.home.heroSecondaryCta}</span>
              </a>
            </div>

            <div className="hero-rise flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/20 pt-5 text-xs sm:text-sm text-white/80" style={{ animationDelay: '700ms' }}>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9B98A]" aria-hidden="true" />
                {lang === 'en' ? 'Medical confidentiality' : 'Confidentialité médicale'}
              </span>
              <span className="inline-flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#D9B98A]" aria-hidden="true" />
                {lang === 'en' ? 'Attentive support' : 'Accompagnement attentif'}
              </span>
            </div>
          </div>
        </div>

        <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 flex items-end justify-between gap-4">
          <p className="hidden sm:block text-xs uppercase tracking-[0.18em] text-white/75">
            {lang === 'en' ? activeHeroSlide.captionEn : activeHeroSlide.captionFr}
          </p>
          <div className="flex items-center gap-2 ml-auto">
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

        <a
          href="#contenu"
          aria-label={lang === 'en' ? 'Scroll down' : 'Défiler vers le bas'}
          className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur animate-bounce"
        >
          <ChevronDown className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>
      <div id="contenu" />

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

      {/* 3. AVIS GOOGLE (conditionnel) */}
      {showReviews && (
        <section className="py-16 lg:py-20 bg-[#F7F3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
              <div className="space-y-3">
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6A40]">
                  <span className="h-px w-8 bg-[#8C6A40]" aria-hidden="true" />
                  {lang === 'en' ? 'Google reviews' : 'Avis Google'}
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.05] text-[#14202b]">
                  {lang === 'en' ? 'What our' : 'Ce que disent'}
                  <br />
                  <span className="italic text-[#8C6A40]">{lang === 'en' ? 'patients say' : 'nos patients'}</span>
                </h2>
              </div>

              <div className="flex items-center gap-8 lg:gap-12">
                <a
                  href={siteConfig.contact.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4"
                  aria-label={lang === 'en' ? 'See all Google reviews' : 'Voir tous les avis Google'}
                >
                  <span className="font-serif text-6xl leading-none text-[#14202b]">{siteConfig.reviewsSummary.rating}</span>
                  <span className="space-y-1">
                    <span className="flex gap-0.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C9A66B] text-[#C9A66B]" />
                      ))}
                    </span>
                    <span className="block text-sm text-[#14202b]/65">
                      {siteConfig.reviewsSummary.count} {lang === 'en' ? 'Google reviews' : 'avis Google'}
                    </span>
                  </span>
                </a>
                <div className="hidden sm:flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollReviews(-1)}
                    aria-label={lang === 'en' ? 'Previous reviews' : 'Avis précédents'}
                    className="h-12 w-12 rounded-full border border-[#14202b]/15 bg-white flex items-center justify-center hover:bg-[#14202b]/5 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollReviews(1)}
                    aria-label={lang === 'en' ? 'Next reviews' : 'Avis suivants'}
                    className="h-12 w-12 rounded-full border border-[#14202b]/15 bg-white flex items-center justify-center hover:bg-[#14202b]/5 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div
              ref={reviewsRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {siteConfig.reviews.map((review) => (
                <article
                  key={review.id}
                  className="snap-start shrink-0 basis-[88%] sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.85rem)] rounded-[28px] border border-[#14202b]/10 bg-white p-7 sm:p-8 flex flex-col"
                >
                  <span className="font-serif text-6xl leading-none text-[#D9C7AA]" aria-hidden="true">“</span>
                  <p dir="auto" className="mt-3 flex-1 text-[15px] leading-8 text-[#14202b]/85">
                    {review.comment}
                  </p>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#14202b]/10 pt-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-12 w-12 shrink-0 rounded-full bg-[#EFE6D8] text-[#8C6A40] flex items-center justify-center font-semibold">
                        {review.author.charAt(0).toUpperCase()}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium text-[#14202b] truncate">{review.author}</span>
                        <span className="block text-sm text-[#14202b]/60">{review.date}</span>
                      </span>
                    </div>
                    <span className="flex gap-0.5 shrink-0" aria-label={`${review.rating} / 5`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C9A66B] text-[#C9A66B]" aria-hidden="true" />
                      ))}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. LE DOCTEUR */}
      <section className="py-16 lg:py-24 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <Reveal direction="left">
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
              <Reveal direction="right">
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
            <div className="mt-8">
              <BeforeAfterGallery />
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
