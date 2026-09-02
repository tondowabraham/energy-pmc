import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant =
  | "primary"
  | "cyan"
  | "secondary"
  | "outline"
  | "outline-light"
  | "outline-cyan"
  | "ghost"
  | "ghost-light";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-brand-green to-[#25a052] text-white hover:from-brand-green-dark hover:to-brand-green shadow-md hover:shadow-glow hover:-translate-y-0.5",
  cyan:
    "bg-gradient-to-r from-brand-cyan to-[#00a8b5] text-white hover:from-[#00a8b5] hover:to-brand-cyan shadow-md hover:shadow-glow-cyan hover:-translate-y-0.5 font-bold",
  secondary:
    "bg-brand-navy border border-white/15 text-white hover:bg-white/10 hover:border-white/30 shadow-sm",
  outline:
    "border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all",
  "outline-light":
    "border border-white/20 bg-white/5 text-white hover:bg-white/15 hover:border-white/40 backdrop-blur-sm transition-all",
  "outline-cyan":
    "border-2 border-brand-cyan/80 text-brand-cyan hover:bg-brand-cyan/10 transition-all",
  ghost:
    "text-brand-green hover:bg-brand-green/10",
  "ghost-light":
    "text-white/80 hover:text-white hover:bg-white/10",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-green focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export function ButtonLink({
  href,
  className = "",
  variant = "primary",
  target,
  rel,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  variant?: ButtonVariant;
  target?: string;
  rel?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-green focus:ring-offset-2 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
