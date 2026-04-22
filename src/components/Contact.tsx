import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackConversion } from "@/lib/tracking";

const Contact = () => {
  const address = "Parseller Mah, Mimar Sinan Cd. No:15a, Avcılar/İstanbul";
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mb-10 text-center">
          <div className="text-[11px] font-semibold uppercase tracking-editorial text-primary">İletişim</div>
          <h2 className="mt-3 text-[2.2rem] sm:text-[2.9rem] lg:text-[3.5rem]">Ulaşmak kolay, süreç net.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-muted-foreground sm:text-base">
            Mobilde daha derli toplu görünmesi için iletişim alanını sadeleştirdim; kartlar ve harita
            artık birbirini boğmuyor.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href="tel:+905423015118"
              onClick={() => trackConversion("call", { location: "contact_section" })}
              className="lux-panel flex gap-4 p-5 transition-smooth hover:border-primary/35"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-spec text-muted-foreground">Telefon</div>
                <div className="mt-1 text-lg font-semibold text-foreground">0542 301 51 18</div>
                <div className="mt-1 text-sm text-muted-foreground">Aramak için dokunun</div>
              </div>
            </a>

            <a
              href="https://wa.me/905423015118"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("whatsapp", { location: "contact_section" })}
              className="lux-panel flex gap-4 p-5 transition-smooth hover:border-success/35"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-success">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-spec text-muted-foreground">WhatsApp</div>
                <div className="mt-1 text-lg font-semibold text-foreground">Hemen mesaj gönder</div>
                <div className="mt-1 text-sm text-muted-foreground">Fotoğraf atıp fiyat sorabilirsiniz</div>
              </div>
            </a>

            <div className="lux-panel p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-spec text-muted-foreground">Adres</div>
                  <div className="mt-1 text-sm leading-6 text-foreground">{address}</div>
                </div>
              </div>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 block">
                <Button variant="outline" size="default" className="w-full gap-2">
                  <Navigation className="h-4 w-4" />
                  Yol Tarifi Al
                </Button>
              </a>
            </div>

            <div className="lux-panel p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <div className="text-[10px] uppercase tracking-spec text-muted-foreground">Çalışma saatleri</div>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex items-center justify-between text-foreground">
                      <span>Pazartesi - Cumartesi</span>
                      <span className="font-semibold">09:00 - 19:00</span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Pazar</span>
                      <span>Kapalı</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.35rem] border border-border shadow-elegant min-h-[420px] bg-secondary">
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 420 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ersin Oto Servis konumu"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
