import type { WithContext, WebSite } from 'schema-dts';

export const websiteSchema: WithContext<WebSite> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'FreelanSign',
  url: 'https://freelansign.fr',
  description: 'Devis conformes en minutes pour freelances',
  inLanguage: 'fr-FR',
  publisher: {
    '@type': 'Organization',
    name: 'FreelanSign',
    logo: {
      '@type': 'ImageObject',
      url: 'https://freelansign.fr/brand/logo.png'
    }
  }
};
