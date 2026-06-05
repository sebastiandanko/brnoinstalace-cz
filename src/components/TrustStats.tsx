const stats = [
  { value: "60 min", label: "Průměrný čas příjezdu" },
  { value: "500+", label: "Spokojených zákazníků" },
  { value: "24/7", label: "Havarijní dostupnost" },
  { value: "15 let", label: "Zkušeností v oboru" },
];

const TrustStats = () => {
  return (
    <section className="bg-deep py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Proč my
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-deep-foreground md:text-4xl">
            Čísla, která mluví za nás
          </h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="mb-2 text-4xl font-extrabold text-primary md:text-5xl">
                {stat.value}
              </p>
              <p className="text-sm font-light text-deep-foreground/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStats;
