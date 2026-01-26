"use client";

import type { ReactNode } from "react";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export default function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        {/* Header */}
        <header className="mb-12 pb-8 border-b border-gray-200">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-gray-600 text-sm font-medium">
            Dernière mise à jour : {lastUpdated}
          </p>
        </header>

        {/* Content */}
        <article className="prose prose-lg max-w-none">
          <style jsx global>{`
            .prose h2 {
              color: #111827;
              font-size: 1.875rem;
              font-weight: 700;
              margin-top: 3rem;
              margin-bottom: 1.5rem;
              padding-top: 1.5rem;
              border-top: 1px solid #e5e7eb;
            }

            .prose h2:first-of-type {
              border-top: none;
              padding-top: 0;
              margin-top: 0;
            }

            .prose h3 {
              color: #03c975;
              font-size: 1.5rem;
              font-weight: 600;
              margin-top: 2rem;
              margin-bottom: 1rem;
            }

            .prose h4 {
              color: #374151;
              font-size: 1.25rem;
              font-weight: 600;
              margin-top: 1.5rem;
              margin-bottom: 0.75rem;
            }

            .prose p {
              color: #4b5563;
              line-height: 1.75;
              margin-bottom: 1.25rem;
            }

            .prose strong {
              color: #1f2937;
              font-weight: 600;
            }

            .prose ul,
            .prose ol {
              color: #4b5563;
              margin-top: 1rem;
              margin-bottom: 1rem;
              padding-left: 1.5rem;
            }

            .prose li {
              margin-top: 0.5rem;
              margin-bottom: 0.5rem;
            }

            .prose ul > li {
              padding-left: 0.375rem;
            }

            .prose a {
              color: #03c975;
              text-decoration: underline;
              text-decoration-color: rgba(3, 201, 117, 0.3);
              text-underline-offset: 2px;
              transition: all 0.2s;
              font-weight: 500;
            }

            .prose a:hover {
              text-decoration-color: #03c975;
              color: #029d5e;
            }

            .prose code {
              background-color: #f3f4f6;
              color: #03c975;
              padding: 0.125rem 0.375rem;
              border-radius: 0.25rem;
              font-size: 0.875em;
              border: 1px solid #e5e7eb;
            }

            .prose table {
              width: 100%;
              margin-top: 1.5rem;
              margin-bottom: 1.5rem;
              border-collapse: collapse;
              border: 1px solid #e5e7eb;
              border-radius: 0.5rem;
              overflow: hidden;
            }

            .prose th {
              background-color: #f9fafb;
              color: #111827;
              font-weight: 600;
              padding: 0.75rem 1rem;
              text-align: left;
              border: 1px solid #e5e7eb;
            }

            .prose td {
              color: #4b5563;
              padding: 0.75rem 1rem;
              border: 1px solid #e5e7eb;
            }

            .prose tr:hover td {
              background-color: rgba(3, 201, 117, 0.05);
            }

            @media print {
              .prose {
                color: #000;
              }

              .prose h2,
              .prose h3,
              .prose h4,
              .prose strong {
                color: #000;
              }

              .prose p,
              .prose li,
              .prose td {
                color: #333;
              }

              .prose a {
                color: #0066cc;
              }
            }
          `}</style>
          {children}
        </article>
      </div>
    </div>
  );
}
