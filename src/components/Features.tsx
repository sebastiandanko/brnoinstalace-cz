import { Clock, ShieldCheck, Sparkles, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import featureZkusenosti from "@/assets/feature-zkusenosti.webp";
import featureSetrny from "@/assets/feature-setrny.webp";
import featureSpolehliv from "@/assets/feature-spolehliv.webp";
import showcaseBefore1 from "@/assets/showcase-before-1.webp";
import showcaseAfter1 from "@/assets/showcase-after-1.webp";
import showcaseBefore2 from "@/assets/showcase-before-2.webp";
import showcaseAfter2 from "@/assets/showcase-after-2.webp";

const features = [
  {
    icon: Clock,
    title: "30+ let zkušeností",
    description: "Desetiletí praxe v oboru instalatérství.",
    image: featureZkusenosti,
  },
  {
    icon: Sparkles,
    title: "Šetrný k domácnosti",
    description: "Vše po sobě uklidíme do posledního detailu.",
    image: featureSetrny,
  },
  {
    icon: ShieldCheck,
    title: "100% spolehlivý",
    description: "Dodržujeme termíny a slovo máme jako smlouvu.",
    image: featureSpolehliv,
  },
];

const showcases = [
  { before: showcaseBefore1, after: showcaseAfter1, label: "Výměna radiátoru" },
  { before: showcaseBefore2, after: showcaseAfter2, label: "Oprava potrubí" },
];

const Features = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation(0.1);
  const { ref: showcaseRef, isVisible: showcaseVisible } = useScrollAnimation(0.1);

  return (
    <section className="bg-background py-12 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div
          ref={sectionRef}
          className={`grid gap-4 grid-cols-2 lg:grid-cols-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Map card */}
          <div className="col-span-2 sm:col-span-1 group flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-card transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
            <div className="relative aspect-square w-full overflow-hidden">
              <img
                src="/zakladna.png"
                alt="Mapa - Brno Lelekovice"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/80 to-transparent p-3 md:p-4">
                <div className="flex items-center gap-1.5 text-white md:gap-2">
                  <MapPin className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
                  <span className="text-xs font-bold md:text-sm">Brno – Lelekovice 811</span>
                </div>
                <p className="mt-0.5 text-[10px] text-white/70 md:mt-1 md:text-xs">Působíme v Brně a okolí</p>
              </div>
            </div>
          </div>

          {/* Feature cards with images */}
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="relative h-28 w-full overflow-hidden bg-muted md:h-40">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col items-center p-4 text-center md:p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground md:mb-4 md:h-12 md:w-12">
                  <feature.icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mb-1 text-sm font-bold text-foreground md:mb-1.5 md:text-lg">
                  {feature.title}
                </h3>
                <p className="text-xs font-light leading-relaxed text-muted-foreground md:text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Before / After showcases */}
        <div
          ref={showcaseRef}
          className={`mt-8 md:mt-10 transition-all duration-700 ${
            showcaseVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="mb-4 text-center text-xl font-bold text-foreground md:mb-6 md:text-2xl">Před a po</h3>
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {showcases.map((s, i) => (
              <div
                key={i}
                className={`group overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 ${
                  showcaseVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="grid grid-cols-2">
                  <div className="relative h-24 overflow-hidden md:h-36">
                    <img src={s.before} alt="Před" className="h-full w-full object-cover" loading="lazy" />
                    <span className="absolute bottom-1 left-1 rounded bg-deep/70 px-1 py-0.5 text-[9px] font-semibold text-white md:text-[10px]">
                      Před
                    </span>
                  </div>
                  <div className="relative h-24 overflow-hidden md:h-36">
                    <img src={s.after} alt="Po" className="h-full w-full object-cover" loading="lazy" />
                    <span className="absolute bottom-1 right-1 rounded bg-primary/80 px-1 py-0.5 text-[9px] font-semibold text-primary-foreground md:text-[10px]">
                      Po
                    </span>
                  </div>
                </div>
                <div className="px-3 py-2 text-center md:px-4 md:py-3">
                  <p className="text-xs font-semibold text-foreground md:text-sm">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
