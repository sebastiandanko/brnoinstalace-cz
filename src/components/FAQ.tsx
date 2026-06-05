import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Phone } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const faqItems = [
  {
    question: "Kolik stojí výměna WC v Brně?",
    answer: (
      <>
        <p className="mb-3">
          Výměna WC včetně práce a základního připojení stojí zhruba{" "}
          <strong>1 500–3 500 Kč</strong>, podle typu WC a složitosti.
        </p>
        <p className="mb-2 font-medium">Cena závisí na:</p>
        <ul className="mb-3 list-disc pl-5 space-y-1">
          <li>Typu WC (závěsné je dražší než stojící)</li>
          <li>Zda potřebuješ nový siegel/příruba (materiál +200–500 Kč)</li>
          <li>Stavu připojení (pokud je prasklá trubka, přibyde práce)</li>
        </ul>
        <p className="mb-2 font-medium">Přibližný rozpis:</p>
        <ul className="mb-3 list-disc pl-5 space-y-1">
          <li>WC závěsné s instalací: <strong>2 500–3 500 Kč</strong></li>
          <li>WC stojící s instalací: <strong>1 500–2 500 Kč</strong></li>
          <li>Pouze demontáž + pokládka (tvé WC): <strong>800–1 200 Kč</strong></li>
        </ul>
        <p className="font-medium text-primary">
          Zavolejte, podívám se na to a dám vám přesnou cenu.
        </p>
      </>
    ),
  },
  {
    question: "Jak moc stojí rekonstrukce koupelny?",
    answer: (
      <>
        <p className="mb-3">
          Kompletní rekonstrukce koupelny se pohybuje od{" "}
          <strong>80 000 do 250 000 Kč</strong>, podle rozsahu a materiálů.
        </p>
        <p className="mb-2 font-medium">Moje vodoinstalační část:</p>
        <ul className="mb-3 list-disc pl-5 space-y-1">
          <li>Demontáž starých rozvodů: 5 000–10 000 Kč</li>
          <li>Nové vodovodní rozvody (voda + kanalizace): 20 000–50 000 Kč</li>
          <li>Instalace vany/sprchového koutu + příslušenství: 15 000–40 000 Kč</li>
          <li>Topení (radiátory, připojení): 10 000–30 000 Kč</li>
        </ul>
        <p className="mb-3 text-muted-foreground text-sm">
          Zbývající náklady jsou obkladač (obklady), elektrikář (osvětlení), zednické práce a materiály.
        </p>
        <p className="mb-2 font-medium">Příklad skutečného projektu:</p>
        <p className="mb-3 text-sm">
          Apartmán 4 m² v Brně-Králově Poli (2024): Sprchový kout + nová topení + radiátor + nové trubky
          = <strong>85 000 Kč</strong> moje část + 120 000 Kč ostatní řemeslníci = <strong>205 000 Kč celkem</strong>
        </p>
        <p className="font-medium text-primary">
          Přijdu na místo, zmapuji si to a dám ti orientační cenu. Bez překvapení.
        </p>
      </>
    ),
  },
  {
    question: "Jaký máte nouzový příplatek? Přijedete v neděli?",
    answer: (
      <>
        <p className="mb-3">
          <strong>Ano, přijedu v neděli, v noci i o Vánocích.</strong>
        </p>
        <p className="mb-2">Nouzový příplatek je <strong>50 % navíc</strong> ke standardní hodinové sazbě.</p>
        <ul className="mb-3 list-disc pl-5 space-y-1">
          <li>Standardní práce (pondělí–pátek, 7–17): <strong>200 Kč/h</strong></li>
          <li>Havárie v pátek večer/víkend: <strong>300 Kč/h</strong> (50 % příplatek)</li>
          <li>Havárie v noci/pozdní večer: <strong>300 Kč/h</strong></li>
          <li>Svátky (Vánoce, Nový rok): <strong>400 Kč/h</strong> (100 % příplatek)</li>
        </ul>
        <p className="mb-3">
          Minimální sazba za výjezd: <strong>1 500 Kč</strong><br />
          <span className="text-sm text-muted-foreground">(i když to bude jen 30 minut práce – havárie čekají na nikoho)</span>
        </p>
        <p className="mb-2 font-medium">Jak to funguje:</p>
        <ol className="mb-3 list-decimal pl-5 space-y-1">
          <li>Zavoláš mě</li>
          <li>Přijedu a vyhodnotím situaci</li>
          <li>Řeknu ti cenu PŘED tím, než začnu pracovat</li>
          <li>Není překvapení na faktuře</li>
        </ol>
        <p className="font-medium text-primary">
          Kapající kohoutek? Ucpaný odpad? Prasklá trubka?{" "}
          <a href="tel:+420604852317" className="underline hover:no-underline">
            Zavolej: +420 604 852 317
          </a>
        </p>
      </>
    ),
  },
  {
    question: "Máte nějaké certifikace a oprávnění?",
    answer: (
      <>
        <p className="mb-3">
          <strong>Ano.</strong> Jsem kvalifikovaný instalatér s licencí a mám 30 let praxe.
        </p>
        <ul className="mb-3 space-y-1">
          <li>✓ Oprávnění k práci s pitnou vodou (dle zákona 120/2002)</li>
          <li>✓ Kvalifikace na plyn (pokud pracuji se plynem)</li>
          <li>✓ Proškolení na bezpečnost (elektricita, topení)</li>
          <li>✓ 30 let praktické zkušenosti v oboru</li>
        </ul>
        <p className="mb-2 font-medium">Co to znamená pro tebe:</p>
        <ul className="mb-3 list-disc pl-5 space-y-1">
          <li>Práce je provedena podle technických norem</li>
          <li>Reference je garantovaná — máš se na koho obrátit</li>
          <li>Pojištění odpovědnosti za případné škody</li>
        </ul>
        <p className="text-sm text-muted-foreground">
          Pokud máš rekonstrukci, kterou kontroluje stavbyvedoucí nebo investor, rád ti předložím všechny potřebné doklady.
        </p>
      </>
    ),
  },
  {
    question: "Jak dlouho trvá výměna radiátoru nebo rekonstrukce koupelny?",
    answer: (
      <>
        <p className="mb-3">
          Výměna radiátoru: <strong>2–4 hodiny</strong> (bez komplikací)<br />
          Kompletní rekonstrukce koupelny: <strong>3–5 dní</strong> (jen moje část)
        </p>
        <p className="mb-2 font-medium">RADIÁTOR (výměna):</p>
        <ul className="mb-3 list-disc pl-5 space-y-1">
          <li>Demontáž starého: 30 minut</li>
          <li>Čistka a příprava systému: 30 minut–1 hodina</li>
          <li>Montáž nového + proplachování: 1–2 hodiny</li>
          <li>Celkem: <strong>2–4 hodiny</strong> (v jeden den)</li>
        </ul>
        <p className="mb-2 font-medium">KOUPELNA (kompletní rekonstrukce):</p>
        <ul className="mb-3 list-disc pl-5 space-y-1">
          <li>Den 1: Demontáž + příprava rozvodů (8–10 hodin)</li>
          <li>Den 2: Nové rozvody vody/kanalizace/topení (8–10 hodin)</li>
          <li>Den 3: Finální připojení, testování (4–6 hodin)</li>
        </ul>
        <p className="mb-3 text-sm text-muted-foreground">
          Pokud jsou nějaké překvapení (prasklé starší trubky, ucpaná kanalizace), přibyde čas. Řeknu ti to DŘÍVE, než budu vykopávat.
        </p>
        <p className="font-medium text-primary">
          Chceš vědět, kolik to bude trvat v tvé situaci?{" "}
          <a href="tel:+420604852317" className="underline hover:no-underline">
            Zavolej, podívám se osobně.
          </a>
        </p>
      </>
    ),
  },
];

const FAQ = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      ref={ref}
      id="faq"
      className={`bg-background py-14 md:py-20 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-5 md:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-2 text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary md:text-sm">
            Časté dotazy
          </h2>
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground md:mb-10 md:text-3xl lg:text-4xl">
            Co vás zajímá?
          </h3>

          <Accordion type="single" collapsible className="space-y-2 md:space-y-3">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-lg border border-border/50 bg-card px-4 shadow-sm md:px-6"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline md:text-base lg:text-lg">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs leading-relaxed text-muted-foreground md:text-sm lg:text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-8 text-center md:mt-10">
            <p className="mb-3 text-sm text-muted-foreground md:mb-4">Máte jiný dotaz?</p>
            <a
              href="tel:+420604852317"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all active:scale-95 hover:shadow-xl hover:shadow-primary/30 hover:brightness-110 md:px-8 md:py-4 md:text-base"
            >
              <Phone className="h-4 w-4" />
              Zavolejte: +420 604 852 317
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
