import Image from "next/image";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className="flex items-center mr-16 h-10 overflow-visible">
      <Image
        src="/brand/logo.png"
        alt="FreelanSign"
        width={320}
        height={320}
        priority
        sizes="(max-width: 768px) 120px, 200px"
        className={`h-10 w-auto object-contain scale-[2.2] origin-left ${className || ""}`}
      />
    </div>
  );
}
