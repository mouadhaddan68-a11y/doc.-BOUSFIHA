import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  CalendarCheck,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { serviceCategories, getServicesByCategory } from '../data/services';
import { useLanguage } from '../context/LanguageContext';
import {
  buildWhatsAppBookingUrl,
  hasConfiguredBookingUrl,
  validateAppointmentForm,
  type ValidationErrors,
} from '../utils/whatsapp';

interface ContactSectionProps {
  defaultService?: string;
}

export function ContactSection({ defaultService = '' }: ContactSectionProps) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const hasDirectionsUrl =
    siteConfig.contact.directionsLink.startsWith('http://') ||
    siteConfig.contact.directionsLink.startsWith('https://');
  const hasGoogleMapsLink =
    siteConfig.contact.googleMapsLink.startsWith('http://') ||
    siteConfig.contact.googleMapsLink.startsWith('https://');
  const showOnlineBooking = hasConfiguredBookingUrl(siteConfig.contact.bookingUrl);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAppointmentForm({ name, phone }, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }
    const url = buildWhatsAppBookingUrl(
      siteConfig.contact.whatsappNumber,
      { name, phone, service, preferredDate, message },
      lang,
    );
    setPreparedUrl(url);
  };

  return (
    <section id="rendez-vous" className="py-16 lg:py-24 bg-[#DDE7E0]/45 border-t border-[#14202b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A40] mb-2">
            {t.home.contactKicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#14202b]">
            {t.home.contactTitlePrefix}{' '}
            <span className="italic text-[#8C6A40]">{t.home.contactTitleAccent}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Practical info, optional online booking, click-to-load Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8C6A40] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-semibold text-[#14202b]">
                    {t.contact.addressLabel}
                  </h3>
                  <p className="text-sm text-[#14202b]/80">
                    <span className="block">{siteConfig.contact.address}</span>
                    <span className="block">{siteConfig.contact.city}</span>
                  </p>
                  <p className="text-xs text-[#14202b]/65">{siteConfig.contact.accessNote}</p>
                  {hasDirectionsUrl ? (
                    <a
                      href={siteConfig.contact.directionsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 rounded-lg border border-[#14202b]/20 text-xs font-semibold text-[#14202b] hover:bg-[#14202b] hover:text-[#F7F3EE] transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.contact.directionsBtn}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 rounded-lg border border-[#14202b]/15 text-xs font-medium text-[#14202b]/70">
                      <Navigation className="w-3.5 h-3.5 text-[#8C6A40]" aria-hidden="true" />
                      <span>
                        {t.contact.directionsBtn} : {siteConfig.contact.directionsLink}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <div className="border-t border-[#14202b]/10 pt-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8C6A40] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-semibold text-[#14202b]">
                    {t.contact.phoneLabel}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-semibold text-[#14202b] hover:text-[#8C6A40] tabular-nums"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <a
                      href={siteConfig.contact.phone2Href}
                      className="font-semibold text-[#14202b] hover:text-[#8C6A40] tabular-nums"
                    >
                      {siteConfig.contact.phone2Display}
                    </a>
                    <span className="text-[#14202b]/30" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={siteConfig.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#8C6A40] hover:underline"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  {siteConfig.contact.email && (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="block text-sm text-[#14202b]/80 hover:text-[#8C6A40]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  )}
                </div>
              </div>

              <div className="border-t border-[#14202b]/10 pt-5 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#8C6A40] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5 w-full">
                  <h3 className="font-serif text-xl font-semibold text-[#14202b]">
                    {t.contact.hoursLabel}
                  </h3>
                  <dl className="space-y-1 text-sm text-[#14202b]/80">
                    {siteConfig.contact.hours.map((row) => (
                      <div key={row.day} className="flex justify-between gap-4">
                        <dt className="font-medium">{lang === 'en' ? row.dayEn : row.day}</dt>
                        <dd className="tabular-nums text-[#14202b]/70">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {showOnlineBooking && (
              <div className="bg-[#14202b] text-[#F7F3EE] rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2.5">
                  <CalendarCheck className="w-5 h-5 text-[#B8956A]" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-semibold">
                    {t.contact.onlineBookingTitle}
                  </h3>
                </div>
                <p className="text-sm text-[#F7F3EE]/80 leading-relaxed">
                  {t.contact.onlineBookingText}
                </p>
                <a
                  href={siteConfig.contact.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B8956A] text-[#14202b] text-sm font-semibold hover:bg-[#C9A77C] transition-colors"
                >
                  <span>{t.contact.onlineBookingBtn}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}

            {/* Click-to-load Google Maps */}
            <div className="bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 space-y-3">
              <h3 className="font-serif text-xl font-semibold text-[#14202b]">
                {t.contact.mapTitle}
              </h3>
              {!mapLoaded ? (
                <div className="rounded-xl bg-[#F7F3EE] border border-[#14202b]/10 p-6 text-center space-y-3">
                  <MapPin className="w-7 h-7 text-[#8C6A40] mx-auto" aria-hidden="true" />
                  <p className="text-xs text-[#14202b]/70">
                    {siteConfig.contact.address} · {siteConfig.contact.city}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#14202b] text-[#F7F3EE] text-xs font-semibold hover:bg-[#1E3040] transition-colors cursor-pointer"
                  >
                    {t.contact.mapLoadBtn}
                  </button>
                </div>
              ) : siteConfig.contact.googleMapsEmbedUrl ? (
                <div className="rounded-xl overflow-hidden border border-[#14202b]/10 aspect-[16/10]">
                  <iframe
                    title={t.contact.mapTitle}
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="rounded-xl bg-[#F7F3EE] border border-[#14202b]/10 p-5 space-y-2 text-sm text-[#14202b]/80">
                  <p>{t.contact.mapUnavailable}</p>
                  <p className="text-xs text-[#8C6A40] font-medium">
                    Google Maps : {siteConfig.contact.googleMapsLink}
                  </p>
                  {hasGoogleMapsLink && (
                    <a
                      href={siteConfig.contact.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold underline"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right column: Appointment Request Form -> WhatsApp */}
          <div className="lg:col-span-7 bg-[#FCFBF9] rounded-2xl border border-[#14202b]/10 p-6 sm:p-8 shadow-sm">
            <div className="mb-6">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14202b]">
                {t.contact.formTitle}
              </h3>
              <p className="text-sm text-[#14202b]/70 mt-1.5">{t.contact.formSubtitle}</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="rdv-name"
                    className="block text-sm font-medium text-[#14202b] mb-1.5"
                  >
                    {t.contact.fieldName}
                  </label>
                  <input
                    id="rdv-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.contact.fieldNamePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#14202b]/20 text-sm text-[#14202b] placeholder:text-[#14202b]/40 focus:border-[#B8956A] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rdv-phone"
                    className="block text-sm font-medium text-[#14202b] mb-1.5"
                  >
                    {t.contact.fieldPhone}
                  </label>
                  <input
                    id="rdv-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.contact.fieldPhonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#14202b]/20 text-sm text-[#14202b] placeholder:text-[#14202b]/40 focus:border-[#B8956A] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="rdv-service"
                    className="block text-sm font-medium text-[#14202b] mb-1.5"
                  >
                    {t.contact.fieldService}
                  </label>
                  <select
                    id="rdv-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#14202b]/20 text-sm text-[#14202b] focus:border-[#B8956A] focus:outline-none"
                  >
                    <option value="">{t.contact.fieldServiceDefault}</option>
                    {serviceCategories.map((category) => (
                      <optgroup key={category.id} label={category.title}>
                        {getServicesByCategory(category.id).map((item) => (
                          <option key={item.slug} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rdv-date"
                    className="block text-sm font-medium text-[#14202b] mb-1.5"
                  >
                    {t.contact.fieldDate}
                  </label>
                  <input
                    id="rdv-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#14202b]/20 text-sm text-[#14202b] focus:border-[#B8956A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rdv-message"
                  className="block text-sm font-medium text-[#14202b] mb-1.5"
                >
                  {t.contact.fieldMessage}
                </label>
                <textarea
                  id="rdv-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.fieldMessagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#14202b]/20 text-sm text-[#14202b] placeholder:text-[#14202b]/40 focus:border-[#B8956A] focus:outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#14202b] text-[#F7F3EE] text-sm font-semibold hover:bg-[#1E3040] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
                <span>{t.contact.submitBtn}</span>
              </button>

              {preparedUrl && (
                <div
                  role="status"
                  className="rounded-xl bg-[#DDE7E0]/60 border border-[#14202b]/15 p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-[#14202b]">
                    <CheckCircle2 className="w-5 h-5 text-[#14202b] shrink-0 mt-0.5" aria-hidden="true" />
                    <p>{t.contact.submittedNote}</p>
                  </div>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#14202b] text-[#F7F3EE] text-xs font-semibold hover:bg-[#1E3040] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#B8956A]" aria-hidden="true" />
                    <span>{t.contact.openWhatsappDirect}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              <p className="text-xs text-[#14202b]/65 leading-relaxed pt-1">
                {t.contact.privacyNotice}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
