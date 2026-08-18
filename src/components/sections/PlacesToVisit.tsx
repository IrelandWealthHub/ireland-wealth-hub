import { ContentCard } from "@/components/ui/ContentCard";
import { SectionShell } from "@/components/ui/SectionShell";
import { getPlaces } from "@/lib/content";

export function PlacesToVisit() {
  const places = getPlaces();

  return (
    <SectionShell
      id="places"
      title="Places to Visit in Ireland"
      subtitle="From dramatic cliffs to vibrant cities — discover the best of the Emerald Isle."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <ContentCard key={place.id}>
            <h3 className="font-display text-xl font-semibold text-gold">{place.name}</h3>
            <p className="mt-1 text-sm font-medium text-cream/70">{place.region}</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
              {place.description}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-gold/80">
              Best time: {place.bestTime}
            </p>
          </ContentCard>
        ))}
      </div>
    </SectionShell>
  );
}
