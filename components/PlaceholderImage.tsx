type PlaceholderImageProps = {
  label: string;
  caption?: string;
  className?: string;
  tone?: "beige" | "charcoal" | "umber";
};

const tones: Record<string, string> = {
  beige: "from-beige/70 via-ivory to-beige/40",
  charcoal: "from-charcoal via-charcoal/90 to-umber",
  umber: "from-umber via-charcoal to-charcoal/80"
};

const textTones: Record<string, string> = {
  beige: "text-charcoal/50",
  charcoal: "text-ivory/60",
  umber: "text-ivory/60"
};

/**
 * Stands in for a real photograph. Swap these out for the studio's actual
 * portfolio images before launch — see README.md. Kept deliberately quiet
 * (no stock photography) so nothing here is mistaken for a real wedding.
 */
export default function PlaceholderImage({
  label,
  caption,
  className = "",
  tone = "beige"
}: PlaceholderImageProps) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <div className="absolute inset-3 border border-current/10" />
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-1 px-6 text-center ${textTones[tone]}`}
      >
        <span className="font-display text-base italic sm:text-lg">{label}</span>
        {caption ? (
          <span className="text-[0.68rem] uppercase tracking-widest2">
            {caption}
          </span>
        ) : null}
      </div>
    </div>
  );
}
