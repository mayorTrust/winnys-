import { useEffect } from 'react';
import { BUSINESS_INFO } from '../config/businessConfig';

export function useDocumentTitle({ title, description, structuredData } = {}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | WINNYS`
      : 'WINNYS — Everyday Essentials & Exceptional Dining in Magbon, Lagos';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }

    // Update or inject accurate LocalBusiness JSON-LD structured data
    const scriptId = 'winnys-structured-data';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const baseJsonLd = structuredData || {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'WINNYS (Winnys Mart & Winny\'s Meals)',
      description:
        'Retail supermarket (Winnys Mart) and restaurant & catering hospitality destination (Winny\'s Meals) located at Winnys Plaza, Magbon Bus Stop, Lagos, Nigeria.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Winnys Plaza, Magbon Bus Stop, Agunmo / Oko-Afo Axis',
        addressLocality: 'Magbon, Lagos',
        addressRegion: 'Lagos',
        addressCountry: 'NG',
      },
      areaServed: 'Magbon, Agunmo, Oko-Afo, Lagos',
    };

    if (BUSINESS_INFO.contacts.martPhone) {
      baseJsonLd.telephone = BUSINESS_INFO.contacts.martPhone;
    }

    script.textContent = JSON.stringify(baseJsonLd);
  }, [title, description, structuredData]);
}
