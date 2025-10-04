import { ReactNode } from "react";

type Color = "brand" | "accent" | "success";

export default function FeatureCard({
  icon,
  title,
  children,
  color = "brand",
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  color?: Color;
}) {
  const colorStyles = {
    brand: "bg-blue-50 border-blue-200 text-[var(--brand)]",
    accent: "bg-orange-50 border-orange-200 text-[var(--accent)]",
    success: "bg-emerald-50 border-emerald-200 text-[var(--success)]",
  };

  return (
    <div className="group rounded-2xl border-2 border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300">
      <div
        className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 ${colorStyles[color]} transition-transform group-hover:scale-110`}
      >
        {icon}
      </div>
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="opacity-75 leading-relaxed">{children}</p>
    </div>
  );
}
