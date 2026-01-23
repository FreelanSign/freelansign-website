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
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        {/* Header */}
        <header className="mb-12 pb-8 border-b border-gray-800">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-gray-400 text-sm">
            Dernière mise à jour : {lastUpdated}
          </p>
        </header>

        {/* Content */}
        <article className="prose prose-invert prose-lg max-w-none">
          <style jsx global>{`
            .prose h2 {
              color: #ffffff;
              font-size: 1.875rem;
              font-weight: 700;
              margin-top: 3rem;
              margin-bottom: 1.5rem;
              padding-top: 1.5rem;
              border-top: 1px solid rgb(31 41 55);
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
              color: #d1d5db;
              font-size: 1.25rem;
              font-weight: 600;
              margin-top: 1.5rem;
              margin-bottom: 0.75rem;
            }

            .prose p {
              color: #9ca3af;
              line-height: 1.75;
              margin-bottom: 1.25rem;
            }

            .prose strong {
              color: #e5e7eb;
              font-weight: 600;
            }

            .prose ul,
            .prose ol {
              color: #9ca3af;
              margin-top: 1rem;
              margin-bottom: 1rem;
            }

            .prose li {
              margin-top: 0.5rem;
              margin-bottom: 0.5rem;
            }

            .prose a {
              color: #03c975;
              text-decoration: underline;
              text-decoration-color: rgba(3, 201, 117, 0.3);
              text-underline-offset: 2px;
              transition: all 0.2s;
            }

            .prose a:hover {
              text-decoration-color: #03c975;
            }

            .prose code {
              background-color: rgb(31 41 55);
              color: #03c975;
              padding: 0.125rem 0.375rem;
              border-radius: 0.25rem;
              font-size: 0.875em;
            }

            .prose table {
              width: 100%;
              margin-top: 1.5rem;
              margin-bottom: 1.5rem;
              border-collapse: collapse;
            }

            .prose th {
              background-color: rgb(31 41 55);
              color: #ffffff;
              font-weight: 600;
              padding: 0.75rem 1rem;
              text-align: left;
              border: 1px solid rgb(55 65 81);
            }

            .prose td {
              color: #9ca3af;
              padding: 0.75rem 1rem;
              border: 1px solid rgb(55 65 81);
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
