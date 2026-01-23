import { type ReactNode } from "react";

interface BadgeProps {
  variant?: "beta" | "new" | "soon" | "success";
  size?: "sm" | "md";
  children: ReactNode;
  className?: string;
}

const variantStyles = {
  beta: "bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] text-white",
  new: "bg-[var(--brand)] text-white",
  soon: "bg-gray-200 text-gray-700",
  success: "bg-[var(--success)] text-white",
};

const sizeStyles = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

export function Badge({
  variant = "beta",
  size = "sm",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full shadow-sm ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
