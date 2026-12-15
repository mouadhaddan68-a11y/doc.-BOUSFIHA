export interface AppointmentFormValues {
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  phone?: string;
}

export function isValidPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s().-]/g, '');
  if (!cleaned) return false;
  return /^\+?[0-9]{8,15}$/.test(cleaned);
}

export function validateAppointmentForm(
  values: Pick<AppointmentFormValues, 'name' | 'phone'>,
  lang: 'fr' | 'en' = 'fr',
): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name =
      lang === 'en'
        ? 'Please enter your full name.'
        : 'Veuillez indiquer votre nom.';
  }
  if (!isValidPhone(values.phone)) {
    errors.phone =
      lang === 'en'
        ? 'Please enter a valid phone number.'
        : 'Veuillez saisir un numéro de téléphone valide.';
  }
  return errors;
}

export function formatAppointmentMessage(
  values: AppointmentFormValues,
  lang: 'fr' | 'en' = 'fr',
): string {
  const lines: string[] = [];

  if (lang === 'en') {
    lines.push('Hello Dr. Bousfiha, I would like to request an appointment.');
    lines.push(`Name: ${values.name.trim()}`);
    lines.push(`Phone: ${values.phone.trim()}`);
    if (values.service.trim()) {
      lines.push(`Requested care / reason: ${values.service.trim()}`);
    }
    if (values.preferredDate.trim()) {
      lines.push(`Preferred date: ${values.preferredDate.trim()}`);
    }
    if (values.message.trim()) {
      lines.push(`Note: ${values.message.trim()}`);
    }
  } else {
    lines.push('Bonjour Dr Bousfiha, je souhaite demander un rendez-vous.');
    lines.push(`Nom : ${values.name.trim()}`);
    lines.push(`Téléphone : ${values.phone.trim()}`);
    if (values.service.trim()) {
      lines.push(`Motif / soin souhaité : ${values.service.trim()}`);
    }
    if (values.preferredDate.trim()) {
      lines.push(`Date souhaitée : ${values.preferredDate.trim()}`);
    }
    if (values.message.trim()) {
      lines.push(`Message : ${values.message.trim()}`);
    }
  }

  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(
  whatsappNumber: string,
  values: AppointmentFormValues,
  lang: 'fr' | 'en' = 'fr',
): string {
  const text = formatAppointmentMessage(values, lang);
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function hasConfiguredStats(
  stats: readonly { value: string }[],
  featureFlag: boolean,
): boolean {
  if (!featureFlag) return false;
  return stats.some((item) => {
    const trimmed = item.value.trim();
    return trimmed.length > 0 && !trimmed.startsWith('[') && !trimmed.endsWith(']');
  });
}

export function hasConfiguredBookingUrl(bookingUrl: string): boolean {
  const trimmed = bookingUrl.trim();
  return trimmed.length > 0 && !trimmed.startsWith('[');
}
