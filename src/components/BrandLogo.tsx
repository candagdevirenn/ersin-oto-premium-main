import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  labelClassName?: string;
  variant?: "full" | "wordmark" | "mark";
  subtitle?: string;
}

const LogoMark = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-md border border-border bg-gradient-card shadow-card",
      className
    )}
    aria-hidden="true"
  >
    <span className="absolute inset-[3px] rounded-[4px] border border-foreground/10" />
    <span className="absolute inset-0 bg-gradient-glow opacity-70" />
    <svg viewBox="0 0 64 64" className="relative z-10 h-7 w-7 text-foreground" fill="none">
      <circle cx="32" cy="32" r="19" stroke="currentColor" strokeOpacity="0.22" strokeWidth="3" />
      <path d="M22 18h20" stroke="currentColor" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 32h14" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M24 24v16" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M39 24h7c4.2 0 7 2.8 7 6.7 0 3.7-2.6 6.3-6.5 6.3H39" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M39 36l11 12" stroke="currentColor" strokeOpacity="0.72" strokeWidth="4" strokeLinecap="round" />
    </svg>
  </span>
);

const BrandLogo = ({
  className,
  labelClassName,
  variant = "full",
  subtitle = "Avcılar · İstanbul",
}: BrandLogoProps) => {
  if (variant === "mark") {
    return <LogoMark className={className} />;
  }

  return (
    <div className={cn("inline-flex items-center gap-3", className)} aria-label="Ersin Oto Servis logosu">
      <LogoMark className="h-10 w-10 sm:h-11 sm:w-11" />
      <div className={cn("min-w-0", labelClassName)}>
        <div className="flex flex-wrap items-baseline gap-2 leading-none">
          <span className="font-display text-[1.45rem] font-semibold tracking-[0.01em] text-foreground sm:text-[1.6rem]">
            ERSİN
          </span>
          <span className="display-italic text-lg text-muted-foreground sm:text-[1.2rem]">Oto</span>
          {variant === "full" && (
            <span className="text-[0.72rem] uppercase tracking-spec text-muted-foreground/80">
              Servis
            </span>
          )}
        </div>
        {variant === "full" && subtitle ? (
          <div className="mt-1 text-[10px] uppercase tracking-spec text-muted-foreground/80">
            {subtitle}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default BrandLogo;
