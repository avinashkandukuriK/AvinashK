// Small SEO helpers shared by pages/layout.

import { profile } from '@data/profile';

export function personJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location,
    },
    // Tells Google these public profiles are the same person.
    sameAs: profile.socials.map((s) => s.href),
  };
}
