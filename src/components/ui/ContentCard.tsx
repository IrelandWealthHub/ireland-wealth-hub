import type { ReactNode } from "react";

interface ContentCardProps {
  children: ReactNode;
  className?: string;
}

export function ContentCard({ children, className = "" }: ContentCardProps) {
  return (
    <article
      className={`glass-card p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-gold/40 ${className}`}
    >
      {children}
    </article>
  );
}
