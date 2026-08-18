import { HeroBackground } from "@/components/layout/HeroBackground";

const ctaLinks = [
  { href: "#sayings", label: "Irish Sayings" },
  { href: "#investing", label: "Investing Tips" },
  { href: "#wellness", label: "Wellness" },
  { href: "#places", label: "Places to Visit" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p
  className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-white sm:text-base"
  style={{ textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}
>
  WISDOM • WEALTH • WELLNESS • WANDERLUST
</p>

<h1 className="font-display text-6xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
  Ireland Wealth Hub

</h1>

<p
   className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white sm:text-xl"
  style={{ textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}
>
  Ancient Irish wisdom for modern life — discover timeless sayings, practical investing, wellness ideas, and Ireland's most beautiful places.
</p>   

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {ctaLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-gold/40 bg-forest/70 px-5 py-2.5 text-sm font-medium text-cream backdrop-blur-sm transition-all hover:border-gold hover:bg-gold/20 hover:text-gold sm:px-6 sm:text-base"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
