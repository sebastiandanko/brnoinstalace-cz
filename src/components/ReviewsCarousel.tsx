import { useState, useRef, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import reviewPlaceholder from "@/assets/review-placeholder.avif";
import reviewBaterie from "@/assets/review-baterie.webp";
import reviewPlyn from "@/assets/review-plyn.webp";
import reviewBojlerInstalace from "@/assets/review-bojler-instalace.webp";
import reviewBojlerVymena from "@/assets/review-bojler-vymena.webp";
import reviewVodaOprava from "@/assets/review-voda-oprava.webp";
import reviewDeska from "@/assets/review-deska.webp";
import reviewRadiator from "@/assets/review-radiator.webp";
import reviewBojlerOprava from "@/assets/review-bojler-oprava.webp";
import logoNejremeslnici from "@/assets/logo-nejremeslnici.webp";
import logoMapycz from "@/assets/logo-mapycz.webp";
import logoFirmycz from "@/assets/logo-firmycz.webp";

type Review = {
  name: string;
  task: string;
  rating: number;
  text: string;
  workImage: string;
  source: "nejremeslnici" | "firmycz" | "mapycz";
  params?: { label: string; value: string }[];
};

const sourceLogos = {
  nejremeslnici: logoNejremeslnici,
  firmycz: logoFirmycz,
  mapycz: logoMapycz,
};

const reviews: Review[] = [
  {
    name: "Peter H.",
    task: "Oprava podlahového topení",
    rating: 5.0,
    text: "Práca bola odvedená v požadovanom rozsahu a s výsledkom sme spokojní.",
    workImage: reviewPlaceholder,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Oprava" },
      { label: "Termín", value: "Do 3 dnů" },
    ],
  },
  {
    name: "Tomáš S.",
    task: "Výměna podomítkové termostatické baterie",
    rating: 4.7,
    text: "Velmi dobrá domluva. Práce udělaná dle požadavků. Doporučen i další řemeslník na dokončovací práce. Doporučuji.",
    workImage: reviewBaterie,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Výměna" },
      { label: "Termín", value: "Do 5 dnů" },
    ],
  },
  {
    name: "Zákazník",
    task: "Rozvod plynu",
    rating: 3.7,
    text: "Pan Danko tuto zakázku realizoval rychle. Cena nebyla ideální, ale vzhledem k rychlosti jsem byl ochoten ji akceptovat.",
    workImage: reviewPlyn,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Montáž" },
      { label: "Termín", value: "Do 2 dnů" },
    ],
  },
  {
    name: "Zákazník",
    task: "Zakoupení, instalace a připojení bojleru",
    rating: 5.0,
    text: "S odvedenou prací jsem spokojený, komunikace byla dobrá a rychlost realizace nadmíru výborná. Pan Danko má mé doporučení.",
    workImage: reviewBojlerInstalace,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Instalace" },
      { label: "Termín", value: "Do 2 dnů" },
    ],
  },
  {
    name: "RNDr M.",
    task: "Výměna bojleru",
    rating: 5.0,
    text: "Vyřízeno bez čekání a objednávání, perfektně provedená práce.",
    workImage: reviewBojlerVymena,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Výměna" },
      { label: "Termín", value: "Druhý den" },
    ],
  },
  {
    name: "Zákazník",
    task: "Oprava vodovodního potrubí",
    rating: 4.7,
    text: "Velmi rychlé a příjemné jednání. Odbornost evidentní. Oceňuji, že do 20 hodin od poptávky bylo zařízeno a hotovo.",
    workImage: reviewVodaOprava,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Oprava" },
      { label: "Termín", value: "Do 20 hodin" },
    ],
  },
  {
    name: "Zákaznice",
    task: "Zapojení plynové varné desky",
    rating: 5.0,
    text: "Skvělá domluva, pán jeden den zavolal a druhý den přijel. Pomohl nad rámec svého oboru. Můžu opravdu doporučit všema deseti.",
    workImage: reviewDeska,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Zapojení" },
      { label: "Termín", value: "Druhý den" },
    ],
  },
  {
    name: "Zákazník",
    task: "Výměna radiátoru",
    rating: 5.0,
    text: "Vše proběhlo k mé plné spokojenosti. Rychlá domluva i řešení vzniklých problémů na místě a kvalitně odvedená práce.",
    workImage: reviewRadiator,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Výměna" },
      { label: "Termín", value: "Do 3 dnů" },
    ],
  },
  {
    name: "Zákazník",
    task: "Oprava bojleru",
    rating: 5.0,
    text: "Pán se ozval rychle, měl čas hned druhý den. Seriózní jednání, udělal vše, co jsem v poptávce požadoval. Je znát, že má zkušenosti. Mohu doporučit.",
    workImage: reviewBojlerOprava,
    source: "nejremeslnici",
    params: [
      { label: "Typ práce", value: "Oprava" },
      { label: "Termín", value: "Druhý den" },
    ],
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const partial = rating - fullStars;

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 md:h-3.5 md:w-3.5 ${
            i < fullStars
              ? "fill-primary text-primary"
              : i === fullStars && partial > 0
              ? "fill-primary/50 text-primary"
              : "fill-muted text-muted"
          }`}
          strokeWidth={0}
        />
      ))}
      <span className="ml-1.5 text-xs font-semibold text-foreground md:text-sm">{rating.toFixed(1)}</span>
    </div>
  );
};

const ReviewsCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { ref: sectionRef, isVisible } = useScrollAnimation(0.1);

  const rafRef = useRef<number>(0);

  const checkScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (!el) return;
      setCanScrollLeft(el.scrollLeft > 2);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
    });
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      el?.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.7;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className={`bg-background py-16 md:py-24 lg:py-32 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-5 md:px-6">
        {/* Header */}
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface px-3 py-1.5 md:gap-3 md:px-5 md:py-2">
            <img src={logoNejremeslnici} alt="NejŘemeslníci" className="h-4 object-contain md:h-5" />
            <img src={logoMapycz} alt="Mapy.cz" className="h-4 object-contain md:h-5" />
            <img src={logoFirmycz} alt="Firmy.cz" className="h-4 object-contain md:h-5" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl">
            90+ ověřených recenzí
          </h2>
          <p className="mt-2 text-sm text-muted-foreground md:mt-3 md:text-base">
            Co říkají naši zákazníci
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation arrows - hidden on mobile, visible on md+ */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-border bg-background p-2.5 shadow-md transition-all hover:shadow-lg md:-left-5 md:flex"
              aria-label="Předchozí"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" strokeWidth={1.5} />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-border bg-background p-2.5 shadow-md transition-all hover:shadow-lg md:-right-5 md:flex"
              aria-label="Další"
            >
              <ChevronRight className="h-5 w-5 text-foreground" strokeWidth={1.5} />
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 md:snap-none md:gap-5"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
          >
            {reviews.map((review, i) => (
              <div
                key={i}
                className={`w-[280px] flex-shrink-0 snap-start overflow-hidden rounded-xl border border-border/60 bg-background shadow-sm transition-all duration-500 hover:shadow-lg md:w-[320px] ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Work photo */}
                <div className="relative h-36 w-full bg-muted md:h-44">
                  <img
                    src={review.workImage}
                    alt={review.task}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute bottom-2 right-2 rounded-md bg-background/90 px-2 py-1 backdrop-blur-sm">
                    <img
                      src={sourceLogos[review.source]}
                      alt={review.source}
                      className="h-3.5 object-contain md:h-4"
                    />
                  </div>
                </div>

                <div className="p-4 md:p-5">
                  <p className="text-sm font-bold text-foreground">{review.name}</p>
                  <p className="mb-2 text-xs text-muted-foreground md:mb-3">{review.task}</p>

                  <StarRating rating={review.rating} />

                  {review.params && (
                    <div className="mt-2 flex flex-wrap gap-1.5 md:mt-3 md:gap-2">
                      {review.params.map((p, j) => (
                        <span
                          key={j}
                          className="rounded-md bg-surface px-2 py-0.5 text-[10px] text-muted-foreground md:px-2.5 md:py-1 md:text-xs"
                        >
                          {p.label}: <span className="font-semibold text-foreground">{p.value}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="mt-2 text-xs font-light leading-relaxed text-muted-foreground line-clamp-3 md:mt-3 md:text-sm">
                    „{review.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll indicators for mobile */}
          <div className="mt-3 flex justify-center gap-1 md:hidden">
            <div className="h-1 w-8 rounded-full bg-primary/30" />
            <div className="h-1 w-1 rounded-full bg-border" />
            <div className="h-1 w-1 rounded-full bg-border" />
          </div>
        </div>

        {/* View all CTA */}
        <div className="mt-8 text-center md:mt-10">
          <a
            href="https://www.nejremeslnici.cz/profil/3865-miroslav-danko"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all active:scale-95 hover:shadow-xl hover:brightness-110 md:px-6"
          >
            Zobrazit všechny recenze
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
