import { ContentCard } from "@/components/ui/ContentCard";
import { DisclaimerBanner } from "@/components/ui/DisclaimerBanner";
import { SectionShell } from "@/components/ui/SectionShell";
import { getInvestingTips } from "@/lib/content";

export function InvestingTips() {
  const tips = getInvestingTips();

  return (
    <SectionShell
      id="investing"
      title="Investing Tips"
      subtitle="General educational principles to help you build a stronger financial foundation."
    >
      <DisclaimerBanner />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tips.map((tip) => (
          <ContentCard key={tip.id}>
            <span className="mb-2 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gold">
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
