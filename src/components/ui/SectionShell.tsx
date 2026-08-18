import type { ReactNode } from "react";

interface SectionShellProps {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  title,
  subtitle,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <h2
            id={`${id}-heading`}
            className="font-display text-3xl font-bold text-gold sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-cream/80 sm:text-lg">
            {subtitle}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
