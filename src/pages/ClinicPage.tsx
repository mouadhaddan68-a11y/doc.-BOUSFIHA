import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Lock, Clock, MapPin, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { siteImages } from '../data/images';
import { PageSeo } from '../components/PageSeo';
import { Reveal } from '../components/Reveal';
import { ResilientImage } from '../components/ResilientImage';
import { ContactSection } from '../components/ContactSection';

export function ClinicPage() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Hygiène & asepsie rigoureuses',
      text: 'Désinfection systématique des surfaces et des dispositifs médicaux entre chaque patient, utilisation de matériel stérile à usage unique et protocoles stricts en médecine esthétique et laser.',
    },
    {
      icon: Lock,
      title: 'Discrétion et confidentialité',
      text: 'Accueil sur rendez-vous afin de limiter l’attente, d’assurer le calme de la salle d’attente et de préserver l’intimité des consultations, notamment en addictologie.',
    },
    {
      icon: Sparkles,
      title: 'Espaces dédiés et équipés',
      text: 'Des salles distinctes pensées pour chaque temps de prise en charge : examen clinique général, soins esthétiques, plateau laser sécurisé et entretien confidentiel.',
    },
  ];

  return (
    <>
      <PageSeo
        title="Le Cabinet — Dr Reda Bousfiha | Espaces de soins, hygiène & accès"
        description="Découvrez le cabinet du Dr Reda Bousfiha : présentation des espaces, règles d’hygiène et de sécurité médicale, galerie et accès."
        path="/le-cabinet"
      />

      <section className="py-14 lg:py-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
              Lieu de soins
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#14202b]">
              Un cabinet conçu pour votre{' '}
              <span className="italic text-[#8C6A40]">sérénité</span>
            </h1>
            <p className="text-base sm:text-lg text-[#14202b]/80 leading-relaxed">
              Le cabinet du {siteConfig.doctorName} réunit dans un environnement lumineux et calme
              la médecine générale, la médecine esthétique, les lasers médicaux et l’addictologie.
              Chaque espace a été aménagé pour vous accueillir avec tact et rigueur médicale.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#FCFBF9] border-y border-[#14202b]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 60}>
                <div className="h-full bg-[#F7F3EE] rounded-2xl border border-[#14202b]/10 p-7 space-y-3">
                  <Icon className="w-6 h-6 text-[#8C6A40]" aria-hidden="true" />
                  <h2 className="font-serif text-2xl font-semibold text-[#14202b]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#14202b]/80 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40]">
              Galerie
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#14202b]">
              Les espaces du <span className="italic text-[#8C6A40]">cabinet</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {siteImages.gallery.map((photo, idx) => (
              <Reveal key={photo.src} delayMs={idx * 60}>
                <figure className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.altFr}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-medium text-[#14202b]">
                    {photo.captionFr}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 bg-[#14202b] text-[#F7F3EE] rounded-2xl p-7 sm:p-9 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="space-y-1.5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8956A]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Accès</span>
              </p>
              <p className="text-sm text-[#F7F3EE]/90">
                {siteConfig.contact.address} · {siteConfig.contact.city}
              </p>
              <p className="text-xs text-[#F7F3EE]/70">{siteConfig.contact.accessNote}</p>
            </div>
            <div className="space-y-1.5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8956A]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Horaires</span>
              </p>
              {siteConfig.contact.hours.map((row) => (
                <p key={row.day} className="text-xs text-[#F7F3EE]/85">
                  {row.day} : {row.time}
                </p>
              ))}
            </div>
            <div className="flex md:justify-end">
              <Link
                to="/soins"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#B8956A] text-[#14202b] text-sm font-semibold hover:bg-[#C9A77C] transition-colors"
              >
                <span>Découvrir nos soins</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
