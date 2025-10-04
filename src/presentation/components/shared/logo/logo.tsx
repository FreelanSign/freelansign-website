import Link from "next/link";

export default function Logo({ className }: { className?: string }) {
    return (
        <Link href="/" className={`inline-flex items-center gap-2 ${className}`} aria-label="FreelanSign, retour à l'accueil">
            <span className="inline-block h-6 w-6 rounded-lg bg-brand border border-[var(--icon-border)] shadow-sm" />
            <span className="font-bold tracking-tight">FreelanSign</span>
            <span className="ml-1 text-xs px-1.5 py-0.5 rounded-md bg-[color-mix(in_oklab,var(--brand),white_85%)] text-brand border border-brand/20">beta</span>
        </Link>
    )
}
