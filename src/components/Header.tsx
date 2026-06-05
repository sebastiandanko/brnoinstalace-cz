import logo from "@/assets/logo-danko.webp";
import { Phone } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 md:px-6 md:py-4">
        <a href="/" className="flex items-center">
          <img src={logo} alt="Instalatérství Danko" className="h-7 md:h-8" />
        </a>
        <a
          href="tel:+420604852317"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all active:scale-95 hover:shadow-md hover:brightness-110 md:gap-2 md:px-5 md:py-2.5 md:text-sm"
        >
          <Phone className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
          <span className="hidden sm:inline">Havarijní linka 24/7</span>
          <span className="sm:hidden">Zavolat</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
