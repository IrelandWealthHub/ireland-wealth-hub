import { ContentCard } from "@/components/ui/ContentCard";
import { SectionShell } from "@/components/ui/SectionShell";
import { getWellnessTips } from "@/lib/content";

export function HealthWellness() {
  const tips = getWellnessTips();

  return (
    <SectionShell
      id="wellness"
      title="Health & Wellness"
      subtitle="Practical tips inspired by Ireland's landscapes, culture, and pace of life."
      className="bg-forest-light/30"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tips.map((tip) => (
          <ContentCard key={tip.id}>
            <span className="mb-2 inline-block rounded-full bg-emerald-900/40 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gold-light">
              {tip.category}
            </span>
            <h3 className="font-display text-xl font-semibold text-cream">{tip.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">{tip.tip}</p>
          </ContentCard>
        ))}
      </div>
    </SectionShell>
  );
}
