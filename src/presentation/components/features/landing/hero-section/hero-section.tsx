"use client";
import {
  motion,
  type Transition,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

const EASE_SOFT: Transition["ease"] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLDivElement | null>(null);


  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const container: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: {
          opacity: 0,
          y: 24,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: EASE_SOFT,
            staggerChildren: 0.2,
            when: "beforeChildren",
          },
        },
      };

  const fadeUp: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: EASE_SOFT,
          },
        },
      };

  const fadeUpSlow: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 60 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: EASE_SOFT,
          },
        },
      };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[color-mix(in_oklab,var(--paper),white_70%)]">

      <motion.div
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl opacity-20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={
          prefersReduced
            ? { opacity: 0.2, scale: 1 }
            : {
                opacity: 0.2,
                scale: [1, 1.05, 1],
              }
        }
        transition={
          prefersReduced
            ? { duration: 0.8, ease: EASE_SOFT }
            : {
                duration: 7,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
              }
        }
        style={
          prefersReduced
            ? {
                background:
                  "radial-gradient(closest-side,var(--brand),transparent)",
              }
            : {
                background:
                  "radial-gradient(closest-side,var(--brand),transparent)",
                y: bgY,
              }
        }
      />

      <motion.div
        className="pointer-events-none absolute top-1/3 -left-32 h-80 w-80 rounded-full blur-3xl opacity-15"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={
          prefersReduced
            ? { opacity: 0.15, scale: 1 }
            : {
                opacity: 0.15,
                scale: [1, 1.04, 1],
              }
        }
        transition={
          prefersReduced
            ? { duration: 0.1, ease: EASE_SOFT }
            : {
                duration: 8,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
              }
        }
        style={
          prefersReduced
            ? {
                background:
                  "radial-gradient(closest-side,var(--success),transparent)",
              }
            : {
                background:
                  "radial-gradient(closest-side,var(--success),transparent)",
                y: bgY,
              }
        }
      />

      <motion.div
        className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full blur-3xl opacity-25"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={
          prefersReduced
            ? { opacity: 0.25, scale: 1 }
            : {
                opacity: 0.25,
                scale: [1, 1.06, 1],
              }
        }
        transition={
          prefersReduced
            ? { duration: 0.1, ease: EASE_SOFT }
            : {
                duration: 9,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
              }
        }
        style={
          prefersReduced
            ? {
                background:
                  "radial-gradient(closest-side,var(--accent),transparent)",
              }
            : {
                background:
                  "radial-gradient(closest-side,var(--accent),transparent)",
                y: bgY,
              }
        }
      />

      <motion.div
        ref={heroRef}
        className="relative mx-auto max-w-7xl px-6 py-40 md:py-48 text-left"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        style={
          prefersReduced
            ? undefined
            : {
                y: contentY,
                opacity: contentOpacity,
              }
        }
      >
        <motion.h1
          variants={fadeUp}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
        >
          Vos <span className="text-brand">devis professionnels</span>
          <br className="hidden md:block" />
          en quelques <span className="text-accent">minutes</span>.
        </motion.h1>

        <motion.p
          variants={fadeUpSlow}
          className="mt-10 text-lg md:text-xl opacity-80 max-w-3xl leading-relaxed"
        >
          FreelanSign simplifie votre administratif : créez, personnalisez et
          envoyez vos devis conformes à la réglementation française.
          <br className="hidden sm:block" />
          <span className="font-semibold text-accent">
            Rejoignez la bêta gratuite
          </span>{" "}
          et gagnez un temps précieux.
        </motion.p>

        <motion.div
          variants={fadeUpSlow}
          className="mt-14 flex flex-col sm:flex-row gap-5 sm:gap-6"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_5%)] px-8 py-3.5 text-base md:text-lg font-semibold text-white shadow-lg shadow-[color-mix(in_oklab,var(--brand),black_12%)] hover:shadow-xl hover:shadow-[color-mix(in_oklab,var(--brand),black_20%)] transition-transform duration-100 will-change-transform hover:-translate-y-1 hover:scale-[1.03]"
          >
            Rejoindre la bêta gratuite
            <span className="ml-2 inline-flex items-center group-hover:translate-x-1.5 transition-transform duration-100">
              →
            </span>
          </Link>
          <Link
            href="/#produit"
            className="inline-flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white/80 backdrop-blur px-8 py-3.5 text-base md:text-lg font-semibold hover:border-accent hover:text-accent transition-[border-color,color,background-color] duration-100"
          >
            Découvrir le produit
          </Link>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-14 md:mt-16 flex flex-wrap items-center gap-4 md:gap-8 text-xs md:text-sm opacity-70"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)]/10 to-[var(--brand)]/10 text-[var(--accent)] font-semibold text-sm">
            <span className="animate-pulse">●</span>
            30 places en bêta
          </span>
          <span className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-success"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Aucune carte bancaire requise
          </span>
          <span className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-success"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Hébergé au sein de l&apos;UE
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
