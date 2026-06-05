import { Zap, Wrench, Cpu } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Havarijní servis",
    description: "Okamžitý výjezd 24/7 při haváriích vody. Minimalizujeme škody a řešíme problém na místě.",
  },
  {
    icon: Wrench,
    title: "Rekonstrukce a montáže",
    description: "Kompletní instalatérské práce od návrhu po realizaci. Koupelny, topení, rozvody vody.",
  },
  {
    icon: Cpu,
    title: "Chytré systémy",
    description: "Inteligentní systémy detekce úniku vody a automatizace domácnosti. Technologie budoucnosti.",
  },
];

const Services = () => {
  return (
    <section className="bg-surface py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Služby
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Co pro vás můžeme udělat
          </h2>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-border/60 bg-background p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-6 inline-flex rounded-lg bg-primary/10 p-3">
                <service.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-foreground">
                {service.title}
              </h3>
              <p className="text-sm font-light leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
