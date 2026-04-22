const brands = [
  "Volkswagen", "BMW", "Mercedes-Benz", "Audi", "Renault", "Peugeot", "Citroën",
  "Ford", "Opel", "Fiat", "Hyundai", "Kia", "Toyota", "Honda", "Nissan",
  "Skoda", "Seat", "Dacia", "Mazda", "Suzuki",
];

const BrandsMarquee = () => {
  return (
    <section className="relative overflow-hidden border-y border-border/80 bg-card/30 py-12 lg:py-14">
      <div className="container mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-editorial text-primary">Markalar</div>
          <h2 className="mt-3 text-[1.9rem] sm:text-[2.4rem] lg:text-[3rem]">
            Avrupa, Asya ve günlük kullanımdaki
            <span className="display-italic text-muted-foreground"> birçok markaya servis</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-muted-foreground">
          Marka logosu gösterip geçmek yerine, bu şeridi daha rafine ve okunur tuttum.
        </p>
      </div>

      <div className="relative overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
        <div className="animate-marquee flex w-max gap-3">
          {[...brands, ...brands].map((brand, idx) => (
            <div key={`${brand}-${idx}`} className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-foreground/88 shadow-card">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsMarquee;
