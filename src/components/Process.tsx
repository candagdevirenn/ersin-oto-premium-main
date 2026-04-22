import { ClipboardList, KeyRound, PhoneCall, Wrench } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "İlk temas",
    desc: "Telefon ya da WhatsApp üzerinden aracı ve şikayeti kısaca öğreniyoruz.",
  },
  {
    icon: ClipboardList,
    title: "Kontrol",
    desc: "Araç gelir gelmez kontrol ediyor, yapılacakları net şekilde listeliyoruz.",
  },
  {
    icon: Wrench,
    title: "Onaylı işlem",
    desc: "Onaydan sonra uyguluyoruz. Süre uzarsa veya yeni kalem çıkarsa yine soruyoruz.",
  },
  {
    icon: KeyRound,
    title: "Temiz teslim",
    desc: "Yapılan işi gösteriyor, teslimde kısa bir özet ve sonraki bakım notunu paylaşıyoruz.",
  },
];

const Process = () => {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mb-10 text-center">
          <div className="text-[11px] font-semibold uppercase tracking-editorial text-primary">İş akışı</div>
          <h2 className="mt-3 text-[2.2rem] sm:text-[2.9rem] lg:text-[3.5rem]">
            Baştan sona
            <span className="display-italic text-muted-foreground"> neyle karşılaşacağınızı bilirsiniz.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-muted-foreground sm:text-base">
            Bu bölüm özellikle mobilde daha rahat okunacak şekilde sıkıştırıldı; gereksiz boşluk ve dev
            tipografi çıkarıldı.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, idx) => (
            <div key={step.title} className="lux-panel relative p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <step.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <span className="text-[10px] uppercase tracking-spec text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-2xl text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
