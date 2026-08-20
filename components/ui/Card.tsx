interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-gray-100 bg-white p-8 shadow-sm ${
        hover
          ? "transition-all duration-300 hover:border-brand-green/30 hover:shadow-lg hover:shadow-brand-green/5"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
