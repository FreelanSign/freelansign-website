import type { Organization, WithContext } from 'schema-dts';

export const organizationSchema: WithContext<Organization> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'FreelanSign',
  url: 'https://freelansign.fr',
  logo: 'https://freelansign.fr/brand/logo.png',
  description: "La solution qui simplifie l'administratif des freelances. Devis personnalisables, mentions légales automatiques, suivi du CA.",
  email: 'freelansign@gmail.com',
  foundingDate: '2025',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'FR'
  }
};
