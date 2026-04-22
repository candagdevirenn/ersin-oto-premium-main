import { ArrowRight, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-workshop.jpg";
import { trackConversion } from "@/lib/tracking";

const metrics = [
  { label: "Aynı ekip", value: "20+ yıl" },
  { label: "Yanıt süresi", value: "5 dk" },
  { label: "Politika", value: "Yazılı fiyat" },
  { label: "Konum", value: "Avcılar" },
];

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute inset-x-0 top-0 h-[440px] bg-gradient-glow" />

      <div className="container relative">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="order-2 lg:order-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3 py-1.5 text-[11px] font-semibold text-primary shadow-card backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              Premium işçilik · Şeffaf servis
            </div>

            <h1 className="max-w-[11ch] text-[2.55rem] leading-[0.96] text-foreground sm:text-[3.35rem] lg:max-w-none lg:text-[4.7rem] xl:text-[5.1rem]">
              Avcılar'da güven veren,
              <span className="block display-italic text-gradient-metallic">yorucu olmayan</span>
              oto servis deneyimi.
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
              Bakım, motor, klima ve lastikte boş konuşmadan ilerliyoruz. Önce aracı görüyor,
              sonra net fiyatı yazıyor, onaydan sonra uyguluyoruz.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 text-sm text-foreground/92">
              {[
                "Net yazılı teklif",
                "Orijinal / OEM parça",
                "Aynı gün teslim imkanı",
              ].map((item) => (
                <div key={item} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-2 backdrop-blur-md">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href="tel:+905423015118"
                onClick={() => trackConversion("call", { location: "hero" })}
                className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-primary px-5 text-sm font-semibold text-primary-foreground shadow-cta transition-smooth hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                Hemen Ara
              </a>
              <a
                href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("whatsapp", { location: "hero" })}
                className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl border border-border bg-card/70 px-5 text-sm font-semibold text-foreground backdrop-blur-md transition-smooth hover:border-primary/30"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp'tan Yaz
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((item) => (
                <div key={item.label} className="lux-panel-soft p-3.5">
                  <div className="text-[10px] uppercase tracking-spec text-muted-foreground">{item.label}</div>
                  <div className="mt-2 text-sm font-semibold text-foreground sm:text-[15px]">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="frame-marks relative overflow-hidden rounded-[1.4rem] border border-border shadow-elegant">
              <div className="absolute inset-0 z-10 bg-gradient-overlay" />
              <img
                src={heroImage}
                alt="Ersin Oto Servis atölyesinde premium bakım hizmeti"
                width={1920}
                height={1280}
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              />

              <div className="absolute inset-x-4 bottom-4 z-20 sm:inset-x-5 sm:bottom-5">
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <div className="lux-panel p-4">
                    <div className="text-[10px] uppercase tracking-spec text-muted-foreground">Atölye standardı</div>
                    <p className="mt-2 text-sm leading-6 text-foreground/92">
                      Aracın başında anlatılan süreç, gösterilen parça ve temiz teslim.
                    </p>
                  </div>
                  <a
                    href="/hizmetler"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-background/88 px-4 py-3 text-sm font-semibold text-foreground backdrop-blur-xl transition-smooth hover:border-primary/40"
                  >
                    Hizmetleri Gör
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
