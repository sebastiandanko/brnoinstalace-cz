import { Phone, Mail, MapPin, Clock, Building2, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      ref={ref}
      id="kontakt"
      className={`bg-deep py-16 md:py-24 lg:py-32 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-5 md:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-16">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary md:mb-3 md:text-sm">
            Kontakt
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-deep-foreground md:text-3xl lg:text-4xl">
            Spojte se s námi
          </h2>
        </div>

        <div className="mx-auto grid max-w-5xl gap-4 grid-cols-2 lg:grid-cols-3 md:gap-8">
          {/* Telefon */}
          <div className="rounded-2xl border border-deep-foreground/10 bg-deep-foreground/5 p-5 md:p-8 transition-all duration-300 hover:bg-deep-foreground/10">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary md:mb-5 md:h-12 md:w-12">
              <Phone className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
            </div>
            <h3 className="mb-1 text-sm font-bold text-deep-foreground md:mb-2 md:text-lg">Telefon</h3>
            <a href="tel:+420604852317" className="text-xs text-deep-foreground/70 transition-colors hover:text-primary md:text-sm">
              +420 604 852 317
            </a>
            <p className="mt-1 text-[10px] text-primary font-medium md:text-xs">Nonstop havarijní linka</p>
          </div>

          {/* Email */}
          <div className="rounded-2xl border border-deep-foreground/10 bg-deep-foreground/5 p-5 md:p-8 transition-all duration-300 hover:bg-deep-foreground/10">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary md:mb-5 md:h-12 md:w-12">
              <Mail className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
            </div>
            <h3 className="mb-1 text-sm font-bold text-deep-foreground md:mb-2 md:text-lg">E-mail</h3>
            <a href="mailto:dankovtp@seznam.cz" className="text-xs text-deep-foreground/70 transition-colors hover:text-primary md:text-sm break-all">
              dankovtp@seznam.cz
            </a>
          </div>

          {/* Adresa */}
          <div className="rounded-2xl border border-deep-foreground/10 bg-deep-foreground/5 p-5 md:p-8 transition-all duration-300 hover:bg-deep-foreground/10">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary md:mb-5 md:h-12 md:w-12">
              <MapPin className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
            </div>
            <h3 className="mb-1 text-sm font-bold text-deep-foreground md:mb-2 md:text-lg">Adresa</h3>
            <p className="text-xs text-deep-foreground/70 md:text-sm">Lelekovice 811</p>
            <p className="text-xs text-deep-foreground/70 md:text-sm">664 31 Lelekovice</p>
          </div>

          {/* Pracovní doba */}
          <div className="rounded-2xl border border-deep-foreground/10 bg-deep-foreground/5 p-5 md:p-8 transition-all duration-300 hover:bg-deep-foreground/10">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary md:mb-5 md:h-12 md:w-12">
              <Clock className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
            </div>
            <h3 className="mb-1 text-sm font-bold text-deep-foreground md:mb-2 md:text-lg">Pracovní doba</h3>
            <ul className="space-y-0.5 text-xs text-deep-foreground/70 md:space-y-1 md:text-sm">
              <li>Po–Pá: 7:00–18:00</li>
              <li>So–Ne: Havárie</li>
            </ul>
          </div>

          {/* IČO */}
          <div className="rounded-2xl border border-deep-foreground/10 bg-deep-foreground/5 p-5 md:p-8 transition-all duration-300 hover:bg-deep-foreground/10">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary md:mb-5 md:h-12 md:w-12">
              <Building2 className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
            </div>
            <h3 className="mb-1 text-sm font-bold text-deep-foreground md:mb-2 md:text-lg">Fakturační údaje</h3>
            <ul className="space-y-0.5 text-xs text-deep-foreground/70 md:space-y-1 md:text-sm">
              <li><span className="font-medium text-deep-foreground/90">IČO:</span> 63371561</li>
              <li>Miroslav Danko</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="col-span-2 flex flex-col items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 p-5 text-center md:col-span-1 md:p-8">
            <h3 className="mb-3 text-sm font-bold text-deep-foreground md:mb-4 md:text-lg">Potřebujete pomoc?</h3>
            <a
              href="tel:+420604852317"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all active:scale-95 hover:shadow-xl hover:brightness-110 md:px-6 md:py-3 md:text-sm"
            >
              Zavolejte nyní
              <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
