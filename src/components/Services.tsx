import { ArrowRight, CircleDot, Cog, Snowflake, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { trackConversion } from "@/lib/tracking";

const services = [
  {
    icon: Wrench,
    title: "Oto Bakım",
    slug: "oto-bakim",
    description: "Periyodik bakım, filtre ve sıvı kontrolleri, fren ve akü ölçümü.",
    benefits: ["30+ kontrol noktası", "Aynı gün teslim", "Servis kitabına uygun"],
  },
  {
    icon: Cog,
    title: "Motor Tamiri",
    slug: "motor-tamiri",
    description: "Arıza tespiti, revizyon ve parça bazlı onarım; gereksiz değişim yok.",
    benefits: ["OBD-II teşhis", "Yazılı teklif", "Garantili işçilik"],
  },
  {
    icon: Snowflake,
    title: "Klima Servisi",
    slug: "klima-servisi",
    description: "Terazili gaz dolumu, koku giderme, kompresör ve kaçak kontrolü.",
    benefits: ["R134a / R1234yf", "Antibakteriyel temizlik", "Hızlı servis"],
  },
  {
    icon: CircleDot,
    title: "Lastik Hizmetleri",
    slug: "lastik-hizmetleri",
    description: "Lastik değişimi, balans, rot ve mevsimlik depolama seçenekleri.",
    benefits: ["3D rot ayarı", "Bilgisayarlı balans", "Depolama seçeneği"],
  },
];

const Services = () => {
  return (
    <section id="services" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-editorial text-primary">Hizmetler</div>
            <h2 className="mt-3 max-w-[10ch] text-[2.2rem] sm:max-w-none sm:text-[2.9rem] lg:text-[3.6rem]">
              Her iş aynı değil;
              <span className="block display-italic text-muted-foreground">her biri için ayrı düzen kurduk.</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-7 text-muted-foreground sm:text-base">
            Daha dolu ama bunaltmayan bir akış için her hizmeti kendi faydasıyla, net içeriğiyle ve
            ayrı detay sayfasıyla anlatıyoruz.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, idx) => (
            <article key={service.title} className="lux-panel group flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <service.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <span className="text-[10px] uppercase tracking-spec text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-2xl text-foreground">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-foreground/90">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={`/hizmetler/${service.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground editorial-link"
              >
                Detayları gör
                <ArrowRight className="h-4 w-4 transition-smooth group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/hizmetler"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/70 px-5 text-sm font-semibold text-foreground transition-smooth hover:border-primary/35"
          >
            Tüm Hizmetler
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="tel:+905423015118"
            onClick={() => trackConversion("call", { location: "services_cta" })}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 text-sm font-semibold text-primary-foreground shadow-cta"
          >
            Hemen Ara
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
