import { ContentCard } from "@/components/ui/ContentCard";
import { SectionShell } from "@/components/ui/SectionShell";
import { getSayings } from "@/lib/content";

export function IrishSayings() {
  const sayings = getSayings();

  return (
    <SectionShell
      id="sayings"
      title="Old Irish Sayings"
      subtitle="Timeless proverbs passed down through generations — each carrying wisdom for modern life."
      className="bg-forest-light/30"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sayings.map((saying) => (
          <ContentCard key={saying.id}>
            <blockquote className="space-y-3">
              <p className="font-display text-lg italic leading-snug text-gold">
                &ldquo;{saying.irish}&rdquo;
              </p>
              <p className="text-base font-medium text-cream">{saying.english}</p>
              <footer className="text-sm text-cream/70">{saying.meaning}</footer>
            </blockquote>
          </ContentCard>
        ))}
      </div>
    </SectionShell>
  );
}
