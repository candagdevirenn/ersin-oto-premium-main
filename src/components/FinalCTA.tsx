import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackConversion } from "@/lib/tracking";

const FinalCTA = () => {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-[1.6rem] border border-border/80 bg-gradient-hero shadow-elegant">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-glow" />
          <div className="relative px-5 py-10 text-center sm:px-8 lg:px-14 lg:py-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-editorial text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Hızlı dönüş
            </div>
            <h2 className="mx-auto mt-5 max-w-3xl text-[2.1rem] sm:text-[2.8rem] lg:text-[4rem]">
              Aracınızda bir şey varsa,
              <span className="block display-italic text-gradient-metallic">tek mesajla başlayalım.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
              Telefonda anlatın ya da WhatsApp'tan fotoğraf gönderin. Gereksiz bekletmeden dönüş yapıyoruz.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="tel:+905423015118" onClick={() => trackConversion("call", { location: "final_cta" })}>
                <Button variant="hero" size="lg" className="w-full gap-3 sm:w-auto">
                  <Phone className="h-4 w-4" />
                  Hemen Ara
                </Button>
              </a>
              <a
                href="https://wa.me/905423015118?text=Merhaba,%20oto%20servis%20için%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("whatsapp", { location: "final_cta" })}
              >
                <Button variant="whatsapp" size="lg" className="w-full gap-3 sm:w-auto">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp'tan Yaz
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
