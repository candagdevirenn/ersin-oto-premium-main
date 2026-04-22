import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { trackConversion } from "@/lib/tracking";

const serviceLinks = [
  { label: "Oto Bakım", to: "/hizmetler/oto-bakim" },
  { label: "Motor Tamiri", to: "/hizmetler/motor-tamiri" },
  { label: "Klima Servisi", to: "/hizmetler/klima-servisi" },
  { label: "Lastik Hizmetleri", to: "/hizmetler/lastik-hizmetleri" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-border/80 bg-card/35">
      <div className="container py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr_1fr]">
          <div>
            <BrandLogo variant="full" />
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              Avcılar'da premium ama ulaşılabilir bir servis deneyimi için; net fiyat, düzenli
              bilgilendirme ve temiz işçilik çizgisinde çalışıyoruz.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-editorial text-foreground">Hizmetler</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {serviceLinks.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="text-muted-foreground transition-smooth hover:text-foreground">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <a
              href="tel:+905423015118"
              onClick={() => trackConversion("call", { location: "footer" })}
              className="lux-panel flex items-start gap-3 p-4 text-sm text-foreground transition-smooth hover:border-primary/35"
            >
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <div className="text-[10px] uppercase tracking-spec text-muted-foreground">Telefon</div>
                <div className="mt-1 font-semibold">0542 301 51 18</div>
              </div>
            </a>
            <a
              href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("whatsapp", { location: "footer" })}
              className="lux-panel flex items-start gap-3 p-4 text-sm text-foreground transition-smooth hover:border-success/35"
            >
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              <div>
                <div className="text-[10px] uppercase tracking-spec text-muted-foreground">WhatsApp</div>
                <div className="mt-1 font-semibold">Hızlı mesaj gönder</div>
              </div>
            </a>
            <div className="lux-panel flex items-start gap-3 p-4 text-sm text-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <div className="text-[10px] uppercase tracking-spec text-muted-foreground">Adres</div>
                <div className="mt-1 leading-6">Parseller Mah, Mimar Sinan Cd. No:15a, Avcılar</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Ersin Oto Servis. Tüm hakları saklıdır.</div>
          <div>Avcılar oto servis · motor tamiri · klima servisi · lastik hizmetleri</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
