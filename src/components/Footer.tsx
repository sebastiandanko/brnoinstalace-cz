import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-deep py-10 md:py-16">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid gap-8 grid-cols-2 md:grid-cols-3 md:gap-12">
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-deep-foreground md:mb-4 md:text-sm">
              Kontakt
            </h3>
            <ul className="space-y-2 text-xs font-light text-deep-foreground/70 md:space-y-3 md:text-sm">
              <li className="flex items-center gap-2 md:gap-3">
                <Phone className="h-3.5 w-3.5 text-primary md:h-4 md:w-4" strokeWidth={1.5} />
                <a href="tel:+420604852317" className="transition-colors hover:text-primary">
                  +420 604 852 317
                </a>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <Mail className="h-3.5 w-3.5 text-primary md:h-4 md:w-4" strokeWidth={1.5} />
                <a href="mailto:dankovtp@seznam.cz" className="transition-colors hover:text-primary break-all">
                  dankovtp@seznam.cz
                </a>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <MapPin className="h-3.5 w-3.5 text-primary md:h-4 md:w-4" strokeWidth={1.5} />
                Brno – Lelekovice 811
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-deep-foreground md:mb-4 md:text-sm">
              Pracovní doba
            </h3>
            <ul className="space-y-1.5 text-xs font-light text-deep-foreground/70 md:space-y-2 md:text-sm">
              <li>Po–Pá: 7:00–18:00</li>
              <li>So–Ne: Havarijní služba</li>
              <li className="font-medium text-primary">Nonstop havarijní linka</li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-deep-foreground md:mb-4 md:text-sm">
              Rychlý kontakt
            </h3>
            <a
              href="tel:+420604852317"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all active:scale-95 hover:shadow-xl hover:brightness-110 md:px-6 md:py-3 md:text-sm"
            >
              <Phone className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
              Zavolejte nyní
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-deep-foreground/10 pt-6 text-center text-[10px] font-light text-deep-foreground/40 md:mt-16 md:pt-8 md:text-xs">
          © 2026 Instalatér Brno – Miroslav Danko. Všechna práva vyhrazena.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
