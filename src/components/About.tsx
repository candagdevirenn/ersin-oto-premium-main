import { Phone, Quote } from "lucide-react";
import aboutImage from "@/assets/about-mechanic.jpg";
import { trackConversion } from "@/lib/tracking";

const points = [
  "Aracı görmeden fiyat sallamıyoruz.",
  "Onaysız işlem açmıyoruz.",
  "Parça seçimini birlikte netleştiriyoruz.",
  "Teslimde yapılan işi tek tek gösteriyoruz.",
];

const About = () => {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="frame-marks relative overflow-hidden rounded-[1.35rem] border border-border shadow-elegant">
            <img
              src={aboutImage}
              alt="Ersin Usta atölyede araç üzerinde çalışırken"
              width={1200}
              height={1500}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-overlay" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-xs">
              <div className="lux-panel p-4">
                <Quote className="h-4 w-4 text-primary" />
                <p className="mt-3 text-sm leading-6 text-foreground/92">
                  Aracınıza kendi aracımızmış gibi bakıyoruz demek klişe; biz bunu teslimde
                  gösterdiğimiz işçilikle kanıtlıyoruz.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-4 text-[11px] font-semibold uppercase tracking-editorial text-primary">Hakkımızda</div>
            <h2 className="max-w-[12ch] text-[2.2rem] sm:text-[2.8rem] lg:max-w-none lg:text-[3.7rem]">
              Lüks görünmek için değil,
              <span className="block display-italic text-muted-foreground">iyi iş çıkarmak için</span>
              uğraşıyoruz.
            </h2>
            <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-7 text-muted-foreground sm:text-base">
              <p>
                2003'ten beri aynı bölgede, aynı disiplinle çalışıyoruz. Müşterinin bizi tekrar
                tercih etme sebebi; gürültülü reklam değil, rahat ilerleyen servis süreci.
              </p>
              <p>
                Atölye düzeni, kullanılan parça, yapılan açıklama ve teslim şekli; hepsi birlikte
                güven hissi yaratır. Biz de tam olarak buna odaklanıyoruz.
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {points.map((point, idx) => (
                <div key={point} className="lux-panel-soft flex gap-3 p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-spec text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-6 text-foreground/92">{point}</p>
                </div>
              ))}
            </div>

            <a
              href="tel:+905423015118"
              onClick={() => trackConversion("call", { location: "about" })}
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/70 px-5 text-sm font-semibold text-foreground transition-smooth hover:border-primary/35"
            >
              <Phone className="h-4 w-4" />
              Bilgi Al
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
