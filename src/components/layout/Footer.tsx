export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-forest py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-display text-lg text-gold">Ireland Wealth Hub</p>
          <p className="text-center text-sm text-cream/70">
            Educational content only. Not financial or medical advice.
          </p>
          <p className="text-sm text-cream/50">&copy; {year} Ireland Wealth Hub</p>
        </div>
      </div>
    </footer>
  );
}
