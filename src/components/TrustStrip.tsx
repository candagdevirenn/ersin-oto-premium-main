import { ArrowRight, Receipt, ShieldCheck, Sparkles } from "lucide-react";

const items = [
  {
    icon: Receipt,
    title: "Yazılı Fiyat",
    desc: "Önce yazıyoruz, sonra dokunuyoruz. Onaysız tek bir vida sökmeyiz.",
  },
  {
    icon: ShieldCheck,
    title: "Ek Ücret Yok",
    desc: "Verdiğimiz fiyat son fiyat. Sonradan 'şu da çıktı' diye bir şey olmaz.",
  },
  {
    icon: Sparkles,
    title: "Değişeni Gösteririz",
    desc: "Söktüğümüz parçayı size gösteririz. Yapılan işi anlatırız. Bu kadar.",
  },
];

const TrustStrip = () => {
  return (
    <section aria-label="Güven politikamız" className="relative -mt-2 pb-8 lg:pb-14">
      <div className="container">
        <div className="overflow-hidden rounded-[1.35rem] border border-border/80 bg-card/65 shadow-card backdrop-blur-xl">
          <div className="grid gap-px bg-border/70 sm:grid-cols-3">
            {items.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-card/80 p-5 transition-smooth hover:bg-secondary/50 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div>
                    <div className="mb-1 text-base text-foreground">
                      {title}
                    </div>
                    <p className="text-sm leading-6 text-muted-foreground">{desc}</p>
                  </div>
                </div>
                <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-foreground/85">
                  Detaylı bilgi
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
