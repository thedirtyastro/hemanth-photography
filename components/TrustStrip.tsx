import { siteConfig } from "@/lib/site-config";

export default function TrustStrip() {
  return (
    <section className="border-y border-charcoal/10 bg-paper">
      <div className="container-editorial grid grid-cols-2 gap-y-8 py-10 sm:grid-cols-4 sm:gap-y-0">
        {siteConfig.trustStats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-2 text-center sm:border-charcoal/10 ${
              i > 0 ? "sm:border-l" : ""
            }`}
          >
            <div className="font-display text-2xl text-charcoal sm:text-3xl">
              {stat.value}
            </div>
            <div className="mt-1 text-[0.68rem] uppercase tracking-widest2 text-charcoal/55">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
