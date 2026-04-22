import { useEffect } from "react";
import { Quote, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "Mehmet Yılmaz",
    role: "Avcılar",
    rating: 5,
    text: "Arıza tespiti netti, fiyat baştan söylendi. Teslimde ne yapıldığını gösterdiler; güven veren tarafı bu oldu.",
  },
  {
    name: "Ayşe Demir",
    role: "Beylikdüzü",
    rating: 5,
    text: "Klima için gittim. Çok daha düzenli ve kaliteli bir servis hissi verdi, gereksiz konuşma yoktu.",
  },
  {
    name: "Caner Özkan",
    role: "Avcılar",
    rating: 5,
    text: "Bakım sonrası araç toplu hissettirdi. Fiyat değişmedi, süreç düzgün ilerledi.",
  },
  {
    name: "Selin Kaya",
    role: "Küçükçekmece",
    rating: 5,
    text: "Rot balans ve lastik değişimini aynı gün bitirdiler. Temiz işçilik ve düzenli teslim aldım.",
  },
];

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 4200, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  useEffect(() => {
    if (!emblaApi) return;
  }, [emblaApi]);

  return (
    <section id="testimonials" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-editorial text-primary">Yorumlar</div>
            <h2 className="mt-3 text-[2.2rem] sm:text-[2.9rem] lg:text-[3.5rem]">
              Güveni en net anlatan şey,
              <span className="block display-italic text-muted-foreground">yeniden gelen müşteri.</span>
            </h2>
          </div>
          <div className="lux-panel-soft flex items-center gap-3 p-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-warning text-warning" />
              ))}
            </div>
            <div className="text-sm text-foreground"><span className="font-semibold">4.8 / 5</span> · 120+ değerlendirme</div>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {testimonials.map((t, idx) => (
              <article key={idx} className="lux-panel min-h-[250px] shrink-0 basis-[88%] p-5 sm:basis-[48%] sm:p-6 lg:basis-[32%]">
                <Quote className="h-7 w-7 text-primary/30" />
                <p className="mt-4 text-sm leading-7 text-foreground/92">“{t.text}”</p>
                <div className="mt-6 border-t border-border/70 pt-4">
                  <div className="font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-smooth hover:border-primary/35"
            aria-label="Önceki yorum"
          >
            ‹
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-smooth hover:border-primary/35"
            aria-label="Sonraki yorum"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
