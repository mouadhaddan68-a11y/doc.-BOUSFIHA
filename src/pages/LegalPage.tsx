import { siteConfig } from '../data/siteConfig';
import { PageSeo } from '../components/PageSeo';

export function LegalPage() {
  return (
    <>
      <PageSeo
        title={`Mentions légales — ${siteConfig.doctorName}`}
        description="Mentions légales, informations professionnelles réglementaires, hébergement et politique de confidentialité du site du Dr Reda Bousfiha."
        path="/mentions-legales"
      />

      <section className="py-14 lg:py-20 bg-[#F7F3EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3 border-b border-[#14202b]/10 pb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
              Informations réglementaires
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#14202b]">
              Mentions <span className="italic text-[#8C6A40]">légales</span>
            </h1>
          </div>

          <div className="space-y-8 text-sm sm:text-base text-[#14202b]/85 leading-relaxed">
            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 sm:p-8 space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-[#14202b]">
                1. Éditeur du site et responsable de publication
              </h2>
              <p>
                <strong>Nom :</strong> {siteConfig.legal.editorName}
              </p>
              <p>
                <strong>Qualité :</strong> {siteConfig.legal.professionalTitle}
              </p>
              {siteConfig.legal.orderRegistration && (
                <p>
                  <strong>Inscription à l’Ordre des médecins :</strong>{' '}
                  {siteConfig.legal.orderRegistration}
                </p>
              )}
              <p>
                <strong>Adresse du cabinet :</strong> {siteConfig.legal.address}
              </p>
              <p>
                <strong>Téléphone :</strong> {siteConfig.legal.phone}
              </p>
              {siteConfig.legal.email && (
                <p>
                  <strong>Adresse électronique :</strong> {siteConfig.legal.email}
                </p>
              )}
            </div>

            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 sm:p-8 space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-[#14202b]">
                2. Hébergement
              </h2>
              <p>
                <strong>Hébergeur :</strong> {siteConfig.legal.hostName}
              </p>
              <p>{siteConfig.legal.hostDetails}</p>
            </div>

            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 sm:p-8 space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-[#14202b]">
                3. Protection des données personnelles & Secret médical
              </h2>
              <p>{siteConfig.legal.dataPolicy}</p>
              <p>
                Aucune donnée de santé ne doit être communiquée via le formulaire de contact
                ou la messagerie WhatsApp. Conformément aux dispositions légales applicables en
                matière de protection des données personnelles, vous disposez d’un droit d’accès,
                de rectification et d’opposition en contactant directement le cabinet à l’adresse
                indiquée ci-dessus.
              </p>
            </div>

            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 sm:p-8 space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-[#14202b]">
                4. Nature des informations publiées
              </h2>
              <p>
                Les contenus médicaux présents sur ce site ont une vocation strictement
                informative et pédagogique. Ils ne constituent en aucun cas un diagnostic, une
                prescription ou une consultation médicale, et ne sauraient se substituer à un
                examen clinique en présentiel par un médecin.
              </p>
              <p>
                En cas d’urgence médicale, veuillez contacter immédiatement les services de
                secours (15).
              </p>
            </div>

            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 sm:p-8 space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-[#14202b]">
                5. Propriété intellectuelle
              </h2>
              <p>
                Les textes, éléments graphiques et structure éditoriale de ce site sont la
                propriété du cabinet du {siteConfig.doctorName}, sauf mention contraire. Toute
                reproduction ou utilisation sans autorisation préalable est interdite.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
