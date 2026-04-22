import { BadgeCheck, Heart, Wallet, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Hızlı ama sakin süreç",
    description: "İş hızlı ilerliyor ama aceleye getirilmiş hissi vermiyor; fark burada.",
    stat: "Aynı gün",
  },
  {
    icon: Wallet,
    title: "Net fiyat çizgisi",
    description: "Kalem kalem teklif veriyoruz. Sonra sürpriz rakam çıkarmıyoruz.",
    stat: "Yazılı",
  },
  {
    icon: BadgeCheck,
    title: "Usta işi detay",
    description: "Parça, işçilik ve teslim düzeni; lüks hissini sadece görüntüden değil süreçten veriyor.",
    stat: "20+ yıl",
  },
  {
    icon: Heart,
    title: "Tavsiye ile büyüyen yer",
    description: "Müşterilerin çoğu bizi tanıdık önerisiyle geliyor; bu en güçlü güven işareti.",
    stat: "4.8/5",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-editorial text-primary">Neden biz</div>
            <h2 className="mt-3 text-[2.2rem] sm:text-[2.9rem] lg:text-[3.5rem]">
              Dış görünüşte değil,
              <span className="block display-italic text-muted-foreground">servis hissinde premium çizgi.</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground sm:text-base">
              Kullanıcı sayfada lüks işletme algısını yalnızca renkten değil, düzenli bilgi akışı ve
              rafine yerleşimden de almalı. Burada onu kuvvetlendirdim.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.title} className="lux-panel p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold text-primary">{feature.stat}</span>
                </div>
                <h3 className="mt-5 text-xl text-foreground">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
