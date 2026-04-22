import { useEffect, useState } from "react";
import { Phone, Menu, X, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { trackConversion } from "@/lib/tracking";
import BrandLogo from "@/components/BrandLogo";

const navItems = [
  { label: "Anasayfa", href: "/#home" },
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Hakkımızda", href: "/#about" },
  { label: "Yorumlar", href: "/#testimonials" },
  { label: "İletişim", href: "/#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/92 backdrop-blur-2xl transition-smooth",
        scrolled ? "py-2.5 shadow-card" : "py-3.5"
      )}
    >
      <div className="container flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0" aria-label="Ersin Oto Servis anasayfa">
          <BrandLogo variant="wordmark" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-editorial text-foreground/82 hover:text-foreground transition-smooth"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("whatsapp", { location: "header" })}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card/70 px-4 text-[11px] font-semibold uppercase tracking-editorial text-foreground hover:border-primary/40 hover:bg-card transition-smooth"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          <a
            href="tel:+905423015118"
            onClick={() => trackConversion("call", { location: "header" })}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 text-[11px] font-semibold uppercase tracking-editorial text-primary-foreground shadow-cta hover:-translate-y-0.5 transition-smooth"
          >
            <Phone className="h-3.5 w-3.5" />
            0542 301 51 18
          </a>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-foreground lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background/98 backdrop-blur-2xl">
          <div className="container flex min-h-[calc(100dvh-5.25rem)] flex-col justify-between gap-8 py-6">
            <div className="space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl border border-border/70 bg-card/60 px-4 py-4 text-sm font-medium text-foreground transition-smooth hover:border-primary/30"
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] uppercase tracking-spec text-muted-foreground">Git</span>
                </a>
              ))}
            </div>

            <div className="lux-panel space-y-3 p-3">
              <a
                href="tel:+905423015118"
                onClick={() => {
                  setOpen(false);
                  trackConversion("call", { location: "header_mobile" });
                }}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary px-4 text-sm font-semibold text-primary-foreground shadow-cta"
              >
                <Phone className="h-4 w-4" />
                Hemen Ara
              </a>
              <a
                href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setOpen(false);
                  trackConversion("whatsapp", { location: "header_mobile" });
                }}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp'tan Yaz
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
