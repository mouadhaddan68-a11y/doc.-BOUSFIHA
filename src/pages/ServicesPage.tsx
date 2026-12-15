import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  serviceCategories,
  getServicesByCategory,
  type CategoryId,
  SERVICE_DISCLAIMER,
} from '../data/services';
import { siteImages } from '../data/images';
import { PageSeo } from '../components/PageSeo';
import { Reveal } from '../components/Reveal';
import { ResilientImage } from '../components/ResilientImage';
import { ContactSection } from '../components/ContactSection';

export function ServicesPage() {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState<CategoryId | 'all'>('all');

  useEffect(() => {
    const hash = location.hash.replace('#', '') as CategoryId;
    if (serviceCategories.some((c) => c.id === hash)) {
      setActiveFilter('all');
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  const visibleCategories =
    activeFilter === 'all'
      ? serviceCategories
      : serviceCategories.filter((c) => c.id === activeFilter);

  return (
    <>
      <PageSeo
        title="Nos soins — Médecine générale, esthétique, lasers & addictologie | Dr Reda Bousfiha"
        description="Découvrez l’ensemble des consultations et soins proposés au cabinet du Dr Reda Bousfiha : médecine générale, médecine esthétique, lasers médicaux et addictologie."
        path="/soins"
      />

      <section className="py-14 lg:py-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
              Soins & consultations
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#14202b]">
              L’ensemble de nos <span className="italic text-[#8C6A40]">soins</span>
            </h1>
            <p className="text-base sm:text-lg text-[#14202b]/80 leading-relaxed">
              Chaque prise en charge repose sur une consultation médicale préalable afin
              d’évaluer votre situation et de définir une approche adaptée, mesurée et sécurisée.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filtrer par domaine de soins"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#EDE6DC] rounded-xl w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#14202b] text-[#F7F3EE]'
                  : 'text-[#14202b]/80 hover:text-[#14202b]'
              }`}
            >
              Tous les domaines
            </button>
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeFilter === cat.id
                    ? 'bg-[#14202b] text-[#F7F3EE]'
                    : 'text-[#14202b]/80 hover:text-[#14202b]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 lg:pb-24 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {visibleCategories.map((category) => {
            const categoryServices = getServicesByCategory(category.id);
            const imgAsset = siteImages[category.imageKey];
            return (
              <div
                key={category.id}
                id={category.id}
                className="scroll-mt-24 pt-10 border-t border-[#14202b]/10 space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 space-y-2">
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#14202b]">
                      {category.title}
                    </h2>
                    <p className="text-sm font-medium text-[#8C6A40]">{category.tagline}</p>
                    <p className="text-base text-[#14202b]/75 max-w-2xl">
                      {category.description}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <div className="rounded-xl overflow-hidden aspect-[16/9] border border-[#14202b]/10">
                      <ResilientImage
                        src={imgAsset.src}
                        alt={imgAsset.altFr}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {categoryServices.map((item, idx) => (
                    <Reveal key={item.slug} delayMs={idx * 40}>
                      <Link
                        to={`/soins/${item.slug}`}
                        className="group h-full bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 flex flex-col justify-between hover:border-[#B8956A] transition-colors space-y-4"
                      >
                        <div className="space-y-2">
                          <h3 className="font-serif text-2xl font-semibold text-[#14202b] group-hover:text-[#8C6A40] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#14202b]/75 leading-relaxed">
                            {item.shortPhrase}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14202b] group-hover:text-[#8C6A40]">
                          <span>En savoir plus</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}

          <p className="text-xs text-[#14202b]/65 border-t border-[#14202b]/10 pt-6">
            {SERVICE_DISCLAIMER}
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
