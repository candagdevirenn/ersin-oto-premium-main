import { MessageCircle, Phone } from "lucide-react";
import { trackConversion } from "@/lib/tracking";

const StickyContactBar = () => {
  return (
    <>
      <a
        href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversion("whatsapp", { location: "floating_button" })}
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card/85 text-success shadow-elegant backdrop-blur-xl transition-smooth hover:-translate-y-1 hover:border-success/40 sm:flex"
        aria-label="WhatsApp ile yaz"
      >
        <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
      </a>

      <div className="pointer-events-none fixed inset-x-0 z-40 sm:hidden" style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <div className="pointer-events-auto mx-auto w-[calc(100%-1rem)] max-w-sm rounded-[1.25rem] border border-border/80 bg-background/88 p-2 shadow-elegant backdrop-blur-2xl animate-dock-in">
          <div className="grid grid-cols-2 gap-2">
            <a
              href="tel:+905423015118"
              onClick={() => trackConversion("call", { location: "sticky_bar_mobile" })}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-3 text-sm font-semibold text-primary-foreground shadow-cta"
            >
              <Phone className="h-4 w-4" />
              Hemen Ara
            </a>
            <a
              href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("whatsapp", { location: "sticky_bar_mobile" })}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-semibold text-foreground"
            >
              <MessageCircle className="h-4 w-4 text-success" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default StickyContactBar;
