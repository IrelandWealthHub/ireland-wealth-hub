interface DisclaimerBannerProps {
  message?: string;
}

export function DisclaimerBanner({
  message = "Educational content only. Not financial advice. Consult a qualified financial adviser before making investment decisions.",
}: DisclaimerBannerProps) {
  return (
    <div
      role="note"
      className="mb-8 rounded-xl border border-gold/40 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-cream sm:text-base"
    >
      <span className="mr-2 font-semibold text-gold">Disclaimer:</span>
      <em>{message}</em>
    </div>
  );
}
