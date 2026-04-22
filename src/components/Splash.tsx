import { useEffect, useState } from "react";
import BrandLogo from "@/components/BrandLogo";

const Splash = () => {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("ersin_splash_v2");
    if (reduce || seen) return;

    setVisible(true);
    document.body.style.overflow = "hidden";

    const leaveTimer = window.setTimeout(() => setLeaving(true), 1650);
    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      sessionStorage.setItem("ersin_splash_v2", "1");
    }, 2250);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-700 ease-out ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-glow opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/96 to-background" />

      <div className="relative flex flex-col items-center gap-7 px-6 text-center">
        <div
          className="opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.08s", animationDuration: "0.8s", animationFillMode: "forwards" }}
        >
          <BrandLogo variant="full" subtitle="Premium bakım · Avcılar" className="justify-center" labelClassName="text-center" />
        </div>

        <div className="relative h-px w-52 overflow-hidden bg-border sm:w-72">
          <div className="absolute inset-0 origin-left bg-gradient-primary animate-splash-line" />
        </div>

        <div
          className="text-[10px] uppercase tracking-spec text-muted-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: "0.52s", animationDuration: "0.75s", animationFillMode: "forwards" }}
        >
          Motor · Klima · Lastik · Bakım
        </div>
      </div>
    </div>
  );
};

export default Splash;
