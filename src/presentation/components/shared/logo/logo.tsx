import Image from "next/image";
import Link from "next/link";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 ${className}`}
      aria-label="FreelanSign, retour à l&apos;accueil"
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
    </Link>
  );
}
