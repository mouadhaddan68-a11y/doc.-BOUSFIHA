import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  formatAppointmentMessage,
  hasConfiguredBookingUrl,
  hasConfiguredStats,
  isValidPhone,
  validateAppointmentForm,
} from './whatsapp';

test('isValidPhone accepts Moroccan and international formats', () => {
  assert.equal(isValidPhone('06 75 35 40 48'), true);
  assert.equal(isValidPhone('+212675354048'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone(''), false);
});

test('validateAppointmentForm catches missing name or invalid phone', () => {
  const errors = validateAppointmentForm({ name: '', phone: '123' }, 'fr');
  assert.ok(errors.name);
  assert.ok(errors.phone);

  const valid = validateAppointmentForm(
    { name: 'Karim Alami', phone: '06 75 35 40 48' },
    'fr',
  );
  assert.deepEqual(valid, {});
});

test('buildWhatsAppBookingUrl encodes structured appointment message', () => {
  const url = buildWhatsAppBookingUrl(
    '212675354048',
    {
      name: 'Nadia Benali',
      phone: '06 11 22 33 44',
      service: 'Consultation de médecine générale',
      preferredDate: '2026-12-20',
      message: 'Disponible le matin',
    },
    'fr',
  );

  assert.ok(url.startsWith('https://wa.me/212675354048?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Nadia Benali'));
  assert.ok(decoded.includes('06 11 22 33 44'));
  assert.ok(decoded.includes('Consultation de médecine générale'));
  assert.ok(decoded.includes('2026-12-20'));
  assert.ok(decoded.includes('Disponible le matin'));
});

test('formatAppointmentMessage supports English copy', () => {
  const msg = formatAppointmentMessage(
    {
      name: 'Samira',
      phone: '+212600000000',
      service: 'General consultation',
      preferredDate: '',
      message: '',
    },
    'en',
  );
  assert.ok(msg.includes('Hello Dr. Bousfiha'));
  assert.ok(msg.includes('Name: Samira'));
});

test('hasConfiguredStats hides placeholder-only stats and respects feature flag', () => {
  assert.equal(
    hasConfiguredStats([{ value: '[À COMPLÉTER]' }], true),
    false,
  );
  assert.equal(
    hasConfiguredStats([{ value: '12 ans' }], false),
    false,
  );
  assert.equal(
    hasConfiguredStats([{ value: '12 ans' }], true),
    true,
  );
});

test('hasConfiguredBookingUrl only activates when non-empty real URL is given', () => {
  assert.equal(hasConfiguredBookingUrl(''), false);
  assert.equal(hasConfiguredBookingUrl('[LIEN]'), false);
  assert.equal(hasConfiguredBookingUrl('https://booking.example.com'), true);
});
