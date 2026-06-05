import { Phone, MessageCircle } from "lucide-react";
import mascot from "@/assets/mascot.webp";

const Hero = () => {
  return (
    <section className="relative flex min-h-[85vh] items-center bg-background pt-16 overflow-hidden md:min-h-[90vh] md:pt-20">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Text - left side */}
          <div className="text-center md:text-left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary animate-fade-up md:mb-4 md:text-sm">
              Miroslav Danko
            </p>
            <h1
              className="mb-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground animate-fade-up sm:text-4xl md:mb-5 md:text-5xl lg:text-6xl"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="text-primary">Preciznost</span> a kvalita
              <br />
              bez kompromisů.
            </h1>
            <p
              className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary/80 animate-fade-up md:text-sm"
              style={{ animationDelay: "0.15s" }}
            >
              30+ let v oboru · 90+ ověřených recenzí
            </p>
            <p
              className="mx-auto mb-8 max-w-lg text-sm font-light leading-relaxed text-muted-foreground animate-fade-up md:mx-0 md:mb-10 md:text-base"
              style={{ animationDelay: "0.2s" }}
            >
              Voda, topení, plyn.
              <br />
              Řeším od kapajícího kohoutku po kompletní rekonstrukce.
            </p>
            <div
              className="flex flex-col items-center gap-3 animate-fade-up md:flex-row md:items-start md:gap-4"
              style={{ animationDelay: "0.3s" }}
            >
              <a
                href="tel:+420604852317"
                className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all active:scale-[0.98] hover:shadow-xl hover:shadow-primary/40 hover:brightness-110 md:px-8 md:py-4 md:text-base"
              >
                <Phone className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.5} />
                Zavolej +420 604 852 317
              </a>
              <a
                href="#kontakt"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary md:text-sm"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                nebo napište zprávu
              </a>
            </div>
          </div>

          {/* Image - right side (bottom on mobile) */}
          <div
            className="relative flex justify-center animate-fade-up md:justify-end"
            style={{ animationDelay: "0.4s" }}
          >
            <img
              src={mascot}
              alt="Miroslav Danko, kvalifikovaný instalatér v Brně s 30letou praxí"
              className="h-auto w-56 max-w-full object-contain sm:w-64 md:w-72 lg:w-80 xl:w-96"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
