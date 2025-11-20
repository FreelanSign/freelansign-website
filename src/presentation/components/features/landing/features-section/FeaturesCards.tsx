"use client";

import { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

type Color = "brand" | "accent" | "success";

export default function FeatureCard({
  icon,
  title,
  children,
  color = "brand",
  variants,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  color?: Color;
  variants?: Variants;
}) {
  const colorStyles: Record<Color, string> = {
    brand:
      "bg-blue-50 border-blue-200 text-[var(--brand)] group-hover:border-blue-300",
    accent:
      "bg-orange-50 border-orange-200 text-[var(--accent)] group-hover:border-orange-300",
    success:
      "bg-emerald-50 border-emerald-200 text-[var(--success)] group-hover:border-emerald-300",
  };

  return (
    <motion.article
      variants={variants}
      whileHover="whileHover"
      className="group relative overflow-hidden rounded-2xl border-2 border-gray-100 bg-white p-8
                 shadow-sm transition-all duration-100 h-full flex flex-col
                 hover:-translate-y-0.5 hover:shadow-md hover:border-gray-200"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full opacity-0 blur-3xl
                   transition-opacity duration-100 group-hover:opacity-20"
        style={{
          background: "radial-gradient(closest-side,var(--paper),transparent)",
        }}
      />

      <div
        className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2
                    transition-transform duration-100 group-hover:scale-110 ${colorStyles[color]}`}
      >
        {icon}
      </div>

      <h3 className="font-bold text-xl mb-3 tracking-tight">{title}</h3>
      <p className="opacity-75 leading-relaxed flex-1">{children}</p>
    </motion.article>
  );
}
