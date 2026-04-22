import { Wrench, Cog, Snowflake, CircleDot, ArrowRight, Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyContactBar from "@/components/StickyContactBar";
import SEO from "@/components/SEO";
import Process from "@/components/Process";
import BrandsMarquee from "@/components/BrandsMarquee";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import ServiceAreas from "@/components/ServiceAreas";
import { Button } from "@/components/ui/button";
import { trackConversion } from "@/lib/tracking";

const hizmetlerFaq = [
  {
    q: "Tüm hizmetlerinizde net fiyat veriyor musunuz?",
    a: "Evet, istisnasız tüm hizmetlerimizde işlem öncesi yazılı kalem kalem teklif veriyoruz. Onayınız olmadan tek bir vida bile sökmüyoruz, sonradan ek ücret çıkmıyor.",
  },
  {
    q: "Birden fazla hizmeti aynı anda yaptırabilir miyim?",
    a: "Tabii ki. Periyodik bakım + klima bakımı + lastik kontrolü gibi paketleri tek bir gelişte tamamlıyoruz. Üstelik birleşik işlerde uygun toplu fiyat sunuyoruz.",
  },
  {
    q: "Yedek parçayı kendim getirebilir miyim?",
    a: "Evet, kendi getirdiğiniz parçaları da takıyoruz. Ancak garantili hizmet için orijinal/OEM parçaları biz tedarik ettiğimizde işçilik garantisi tam olarak geçerlidir.",
  },
  {
    q: "Aracımı bırakmak için araç verir misiniz?",
    a: "Bekleme süresi 1 saatten uzun sürecek işlerde randevu sırasında size haber veriyoruz. Yakın bölgelerden gelen müşterilerimize zaman planlamasında yardımcı oluyoruz.",
  },
];

const services = [
  {
    icon: Wrench,
    title: "Oto Bakım",
    slug: "oto-bakim",
    image: "/_static/svc-1.jpg",
    desc: "Yağ, filtre, fren, akü kontrolü. Aracınız üretici tablosuna göre bakımdan geçer.",
    duration: "2-4 saat",
    benefits: ["30 noktada kontrol", "Üretici servis kitabına uygun", "İşçilik garantili"],
  },
  {
    icon: Cog,
    title: "Motor Tamiri",
    slug: "motor-tamiri",
    image: "/_static/svc-2.jpg",
    desc: "Önce cihazla okuyoruz, sonra konuşuyoruz. Sökmeden önce sorun belli olur.",
    duration: "İşe göre",
    benefits: ["OBD-II tarama (ücretsiz)", "Yazılı arıza raporu", "Onaysız işlem yok"],
  },
  {
    icon: Snowflake,
    title: "Klima Servisi",
    slug: "klima-servisi",
    image: "/_static/svc-3.jpg",
    desc: "Gaz dolumu, antibakteriyel temizlik, kompresör tamiri. Yazlık-kışlık iş.",
    duration: "30-90 dk",
    benefits: ["R134a ve R1234yf", "Antibakteriyel temizlik", "Sezonluk fiyat"],
  },
  {
    icon: CircleDot,
    title: "Lastik Hizmetleri",
    slug: "lastik-hizmetleri",
    image: "/_static/svc-4.jpg",
    desc: "Lastik değişimi, balans, rot ayarı. Mevsimlik lastiğinizi de bizde bırakın.",
    duration: "30-45 dk",
    benefits: ["Bilgisayarlı balans", "3D / lazer rot", "Lastik depolama"],
  },
];

const Hizmetler = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Ersin Oto Servis",
    url: "https://ersinotoservis.lovable.app/hizmetler",
    telephone: "+905423015118",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Parseller Mah, Mimar Sinan Cd. No:15a",
      addressLocality: "Avcılar",
      addressRegion: "İstanbul",
      addressCountry: "TR",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Oto Servis Hizmetleri",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
      })),
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20 sm:pb-0">
      <SEO
        title="Hizmetler | Ersin Oto Servis Avcılar — Oto Bakım, Motor, Klima, Lastik"
        description="Avcılar oto servis hizmetleri: oto bakım, motor tamiri, klima servisi ve lastik hizmetleri. Net fiyat, garantili işçilik, hızlı teslim. 0542 301 51 18"
        canonical="/hizmetler"
        jsonLd={jsonLd}
      />
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-glow" />

          <div className="container relative">
            <nav className="text-xs uppercase tracking-widest text-muted-foreground mb-5">
              <Link to="/" className="hover:text-primary transition-smooth">Anasayfa</Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">Hizmetler</span>
            </nav>

            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-editorial text-primary">
              <Wrench className="w-3.5 h-3.5" />
              Avcılar / İstanbul
            </span>

            <h1 className="mb-5 max-w-4xl text-[2.45rem] leading-[0.96] sm:text-[3.25rem] lg:text-[4.8rem]">
              Tüm hizmetler aynı çizgide;
              <span className="block display-italic text-gradient-metallic">daha dolu, daha rafine, daha okunur.</span>
            </h1>

            <p className="mb-8 max-w-2xl text-[15px] leading-7 text-muted-foreground sm:text-lg">
              Bakım, motor, klima ve lastik sayfalarını ana sayfadaki premium hissin gerisinde bırakmamak için
              aynı dilde toparladım. Her hizmette net içerik, akış ve fayda alanı var.
            </p>

            {/* Quick trust indicators */}
            <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Yazılı fiyat",
                "Aynı gün teslim",
                "20+ yıl ustalık",
                "İşçilik garantili",
              ].map((item) => (
                <div key={item} className="lux-panel-soft flex items-center gap-2 px-3 py-3 text-sm text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+905423015118"
                onClick={() => trackConversion("call", { location: "hizmetler_hero" })}
              >
                <Button variant="hero" size="xl" className="gap-2 w-full sm:w-auto">
                  <Phone className="w-5 h-5" /> Hemen Ara: 0542 301 51 18
                </Button>
              </a>
              <a
                href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("whatsapp", { location: "hizmetler_hero" })}
              >
                <Button variant="whatsapp" size="xl" className="gap-2 w-full sm:w-auto">
                  <MessageCircle className="w-5 h-5" /> WhatsApp'tan Yaz
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Services grid */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="mb-4 inline-block rounded-full border border-primary/20 bg-card/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-editorial text-primary">
                Dört temel iş
              </span>
              <h2 className="text-[2.1rem] sm:text-[2.7rem] lg:text-[3.4rem]">
                İhtiyacınıza göre <span className="text-gradient-primary">hizmeti seçin.</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {services.map((s) => (
                <Link
                  to={`/hizmetler/${s.slug}`}
                  key={s.slug}
                  className="group relative rounded-[1.3rem] border border-border/80 bg-card/80 p-6 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/30"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/12 text-primary transition-spring group-hover:scale-105">
                        <s.icon className="w-7 h-7 text-primary-foreground" strokeWidth={2} />
                      </div>
                      <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-spec text-muted-foreground">
                        {s.duration}
                      </span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-smooth mt-2" />
                  </div>
                  <h2 className="mb-2 text-2xl text-foreground">
                    {s.title}
                  </h2>
                  <p className="mb-4 text-sm leading-7 text-muted-foreground">{s.desc}</p>

                  <ul className="mb-5 space-y-2 border-b border-border pb-5">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-foreground/90">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="text-sm font-semibold text-primary inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                    Detayları gör <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Process />
        <BrandsMarquee />
        <ServiceAreas />
        <FAQSection items={hizmetlerFaq} title="Hizmetler Hakkında SSS" badge="Sorular" />
        <FinalCTA />
      </main>

      <Footer />
      <StickyContactBar />
    </div>
  );
};

export default Hizmetler;
