import type { WithContext, BlogPosting } from 'schema-dts';
import type { BlogPost } from '@/core/domain/entities/blog-post.entity';

export function createBlogPostingSchema(post: BlogPost): WithContext<BlogPosting> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.frontmatter.title,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.date,
    author: {
      '@type': 'Organization',
      name: 'FreelanSign'
    },
    publisher: {
      '@type': 'Organization',
      name: 'FreelanSign',
      logo: {
        '@type': 'ImageObject',
        url: 'https://freelansign.fr/brand/logo.png'
      }
    },
    description: post.frontmatter.title,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://freelansign.fr/blog/${post.slug}`
    },
    keywords: post.frontmatter.tags?.join(', ')
  };
}
