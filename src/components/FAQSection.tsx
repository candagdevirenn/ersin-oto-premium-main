import { useState } from "react";
import { Plus } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
  badge?: string;
}

const FAQSection = ({ items, title = "Sıkça Sorulan Sorular", badge = "SSS" }: FAQProps) => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 lg:py-28">
      <div className="container max-w-4xl">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-card/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-editorial text-primary">
            {badge}
          </span>
          <h2 className="text-[2.15rem] sm:text-[2.75rem] lg:text-[3.4rem]">
            {title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gradient-primary">{title.split(" ").slice(-1)}</span>
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-[1.2rem] border transition-smooth ${
                  isOpen
                    ? "border-primary/30 bg-card shadow-card"
                    : "border-border/80 bg-card/65 hover:border-primary/20"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  aria-expanded={isOpen}
                >
                  <span className="pr-3 text-[15px] leading-6 text-foreground sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-spring ${
                      isOpen
                        ? "bg-primary text-primary-foreground rotate-45"
                        : "bg-secondary text-primary"
                    }`}
                  >
                    <Plus className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 text-sm leading-7 text-muted-foreground sm:px-6">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
