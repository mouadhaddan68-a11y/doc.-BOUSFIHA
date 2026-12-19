import { Link } from 'react-router-dom';
import { ArrowRight, Globe, MessageCircle, Award } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { siteImages } from '../data/images';
import { serviceCategories } from '../data/services';
import { PageSeo } from '../components/PageSeo';
import { ResilientImage } from '../components/ResilientImage';
import { ContactSection } from '../components/ContactSection';

export function DoctorPage() {
  return (
    <>
      <PageSeo
        title="Dr Reda Bousfiha — Médecin généraliste, esthétique, lasers & addictologie"
        description="Présentation du Dr Reda Bousfiha : parcours, domaines de pratique (médecine générale, médecine esthétique, lasers médicaux, addictologie) et philosophie de soins."
        path="/dr-reda-bousfiha"
      />

      <section className="py-14 lg:py-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] border border-[#14202b]/10 shadow-sm bg-[#EDE6DC]">
                <ResilientImage
                  src={siteImages.doctorPortrait.src}
                  alt={siteImages.doctorPortrait.altFr}
                  className="w-full h-full object-cover object-top"
                  eager
                />
              </div>
              <p className="mt-3 text-xs text-[#14202b]/65">
                Espace d’accueil du cabinet du Dr Reda Bousfiha
              </p>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
                  Votre médecin
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#14202b]">
                  Dr Reda <span className="italic text-[#8C6A40]">Bousfiha</span>
                </h1>
                <p className="text-base font-medium text-[#14202b]/75">
                  {siteConfig.specialtyLine}
                </p>
              </div>

              <div className="space-y-4 text-base text-[#14202b]/80 leading-relaxed max-w-2xl">
                {siteConfig.doctor.bioExtended.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <blockquote className="py-5 border-y border-[#14202b]/15 font-serif text-2xl italic text-[#14202b] leading-snug max-w-2xl">
                {siteConfig.doctor.quote}
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {siteConfig.doctor.formations.length > 0 && (
                  <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[#8C6A40]">
                      <Award className="w-5 h-5" aria-hidden="true" />
                      <h2 className="font-serif text-xl font-semibold text-[#14202b]">
                        Parcours & Formations
                      </h2>
                    </div>
                    <ul className="space-y-2 text-sm text-[#14202b]/80">
                      {siteConfig.doctor.formations.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#B8956A] shrink-0 mt-2"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
  
                  )}

                <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#8C6A40]">
                    <Globe className="w-5 h-5" aria-hidden="true" />
                    <h2 className="font-serif text-xl font-semibold text-[#14202b]">
                      Langues de consultation
                    </h2>
                  </div>
                  <p className="text-sm text-[#14202b]/80">
                    {siteConfig.doctor.languages.join(' · ')}
                  </p>
                  {siteConfig.doctor.experiencePlaceholder && (
                    <p className="text-xs text-[#14202b]/65 pt-1">
                      Expérience clinique : {siteConfig.doctor.experiencePlaceholder}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#14202b]">
                  Domaines de <span className="italic text-[#8C6A40]">pratique</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {serviceCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/soins#${cat.id}`}
                      className="group bg-[#FCFBF9] rounded-xl border border-[#14202b]/10 p-5 hover:border-[#B8956A] transition-colors space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-xl font-semibold text-[#14202b] group-hover:text-[#8C6A40]">
                          {cat.title}
                        </h3>
                        <ArrowRight className="w-4 h-4 text-[#8C6A40]" aria-hidden="true" />
                      </div>
                      <p className="text-xs text-[#14202b]/70">{cat.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#14202b] text-[#F7F3EE] text-sm font-semibold hover:bg-[#1E3040] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
                  <span>Prendre rendez-vous sur WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
