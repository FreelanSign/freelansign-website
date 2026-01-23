import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "brand" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className = "", variant = "primary", size = "md", children, ...props },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 will-change-transform";

    const variants = {
      primary:
        "bg-[var(--brand)] text-white hover:shadow-lg hover:scale-[1.02] hover:-translate-y-0.5 focus-visible:ring-[var(--brand)]",
      secondary:
        "bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-500",
      outline:
        "border-2 border-gray-200 bg-white/80 backdrop-blur hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-gray-500",
      brand:
        "bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] text-white shadow-lg shadow-[color-mix(in_oklab,var(--brand),black_12%)] hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 focus-visible:ring-[var(--brand)]",
      accent:
        "bg-[var(--accent)] text-white shadow-md hover:shadow-lg hover:scale-[1.02] hover:-translate-y-0.5 focus-visible:ring-[var(--accent)]",
      ghost:
        "bg-transparent hover:bg-gray-100 text-gray-700 focus-visible:ring-gray-500",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm gap-1.5",
      md: "h-11 px-6 py-2.5 gap-2",
      lg: "h-13 px-8 py-3.5 text-lg gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
