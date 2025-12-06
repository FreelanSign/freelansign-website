import Link from "next/link";
import Image from "next/image";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 ${className}`}
      aria-label="FreelanSign, retour à l'accueil"
    >
      {/* Logo image */}
      <Image
        src="/brand/logo.png" // 🟢 chemin vers ton image (à adapter)
        alt="FreelanSign"
        width={200}
        height={32}
        priority
        sizes="(max-width: 768px) 120px, 200px"
        className="h-10 w-auto"
      />

      {/* Texte optionnel (supprimé ou laissé selon ton choix) */}
      {/* <span className="font-bold tracking-tight">FreelanSign</span> */}

      {/* Badge beta (tu peux le garder ou le retirer) */}
      <span className="ml-1 text-xs px-1.5 py-0.5 rounded-md bg-[color-mix(in_oklab,var(--brand),white_85%)] text-brand border border-brand/20">
        beta
      </span>
    </Link>
  );
}
