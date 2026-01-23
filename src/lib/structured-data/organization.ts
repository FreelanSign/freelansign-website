import type { WithContext, Organization } from 'schema-dts';

export const organizationSchema: WithContext<Organization> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'FreelanSign',
  url: 'https://freelansign.fr',
  logo: 'https://freelansign.fr/brand/logo.png',
  description: "La solution qui simplifie l'administratif des freelances. Devis personnalisables, mentions légales automatiques, suivi du CA.",
  email: 'contact@freelansign.com',
  foundingDate: '2024',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'FR'
  }
};
