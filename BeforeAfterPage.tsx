import { siteConfig } from '../data/siteConfig';
import { PageSeo } from '../components/PageSeo';
import { BeforeAfterGallery } from '../components/BeforeAfterGallery';
import { ContactSection } from '../components/ContactSection';

export function BeforeAfterPage() {
  return (
    <>
      <PageSeo
        title={`Avant / Après — ${siteConfig.doctorName}`}
        description="Documentation clinique illustrative. Chaque résultat dépend de la situation de départ."
        path="/avant-apres"
      />

      <section className="py-14 lg:py-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
              Documentation clinique
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#14202b]">
              Avant &amp; <span className="italic text-[#8C6A40]">Après</span>
            </h1>
            <p className="text-sm text-[#14202b]/75">
              Chaque résultat dépend de la situation de départ et reste variable selon chaque
              patient.
            </p>
          </div>

          <BeforeAfterGallery />
        </div>
      </section>

      <ContactSection />
    </>
  );
}
