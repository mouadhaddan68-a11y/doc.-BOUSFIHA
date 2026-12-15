import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { PageSeo } from '../components/PageSeo';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  const { lang } = useLanguage();

  return (
    <>
      <PageSeo
        title={
          lang === 'en'
            ? `Contact & Appointments — ${siteConfig.doctorName}`
            : `Contact & Rendez-vous — ${siteConfig.doctorName}`
        }
        description={
          lang === 'en'
            ? 'Contact the clinic of Dr. Reda Bousfiha by phone, WhatsApp, or appointment request form.'
            : 'Prendre rendez-vous avec le Dr Reda Bousfiha : adresse, horaires, itinéraire et demande de contact par WhatsApp.'
        }
        path="/contact"
      />

      <section className="pt-12 pb-6 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40] mb-2">
            {lang === 'en' ? 'Clinic Reception' : 'Accueil & Secrétariat'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#14202b]">
            {lang === 'en' ? 'Contact & ' : 'Contact & '}
            <span className="italic text-[#8C6A40]">
              {lang === 'en' ? 'Appointments' : 'Rendez-vous'}
            </span>
          </h1>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
