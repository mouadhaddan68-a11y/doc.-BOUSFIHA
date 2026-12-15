import test from 'node:test';
import assert from 'node:assert/strict';
import { services, serviceCategories, SERVICE_DISCLAIMER } from './services';

test('all 4 categories and 19 services are defined with unique slugs', () => {
  assert.equal(serviceCategories.length, 4);
  assert.equal(services.length, 19);

  const slugs = new Set(services.map((s) => s.slug));
  assert.equal(slugs.size, services.length);
});

test('relatedSlugs always reference valid existing service slugs', () => {
  const slugSet = new Set(services.map((s) => s.slug));
  for (const service of services) {
    assert.ok(service.steps.length >= 3, `${service.slug} should have at least 3 steps`);
    assert.ok(service.faq.length >= 2, `${service.slug} should have at least 2 FAQs`);
    for (const rel of service.relatedSlugs) {
      assert.ok(slugSet.has(rel), `Invalid relatedSlug "${rel}" in ${service.slug}`);
    }
  }
});

test('medical deontology check: no forbidden promotional claims or specialist label', () => {
  const forbiddenPatterns = [
    /\bmeilleur(e|s)?\b/i,
    /\bgaranti(e|s)?\b/i,
    /r[ée]sultat assur[ée]/i,
    /\bsp[ée]cialiste\b/i,
    /\bmiracle\b/i,
    /\b\d+\s*(dh|mad|€|\$)\b/i,
  ];

  for (const service of services) {
    const corpus = [
      service.title,
      service.shortPhrase,
      service.summary,
      ...service.whatIsIt,
      ...service.forWho,
      ...service.precautions,
      ...service.steps.map((s) => `${s.title} ${s.detail}`),
      ...service.faq.map((f) => `${f.question} ${f.answer}`),
    ].join(' ');

    for (const pattern of forbiddenPatterns) {
      assert.equal(
        pattern.test(corpus),
        false,
        `Forbidden pattern ${pattern} matched in service "${service.slug}"`,
      );
    }
  }

  assert.ok(SERVICE_DISCLAIMER.includes('ne remplacent pas un avis médical personnalisé'));
});
