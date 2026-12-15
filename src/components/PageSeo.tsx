import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

interface PageSeoProps {
  title: string;
  description: string;
  path?: string;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function PageSeo({ title, description, path }: PageSeoProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const canonicalUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${path ?? window.location.pathname}`
        : '';

    if (canonicalUrl) {
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MedicalClinic',
          name: `Cabinet du ${siteConfig.doctorName}`,
          description,
          telephone: '+212675354048',
          url: canonicalUrl || undefined,
          address: {
            '@type': 'PostalAddress',
            streetAddress: siteConfig.contact.address,
            addressLocality: siteConfig.contact.city,
          },
          medicalSpecialty: [
            'GeneralPractice',
            'AestheticMedicine',
            'MedicalLaser',
            'Addictology',
          ],
        },
        {
          '@type': 'Physician',
          name: siteConfig.doctorName,
          description: siteConfig.specialtyLine,
          telephone: '+212675354048',
          knowsLanguage: siteConfig.doctor.languages,
        },
      ],
    };

    let ldScript = document.head.querySelector<HTMLScriptElement>('script#clinic-jsonld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'clinic-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schemaData);
  }, [title, description, path]);

  return null;
}
