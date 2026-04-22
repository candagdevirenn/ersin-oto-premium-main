import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const areas = [
  { name: "Avcılar", note: "Merkez ve tüm mahalleler" },
  { name: "Beylikdüzü", note: "Yakın erişim" },
  { name: "Küçükçekmece", note: "15-20 dk" },
  { name: "Esenyurt", note: "Randevulu hızlı akış" },
  { name: "Bahçeşehir", note: "TEM bağlantısına yakın" },
  { name: "Bakırköy", note: "Kolay ulaşım" },
  { name: "Florya", note: "Yakın bölge" },
  { name: "Hadımköy", note: "Planlı servis kabulü" },
];

const ServiceAreas = () => {
  const mapsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("Parseller Mah, Mimar Sinan Cd. No:15a, Avcılar/İstanbul");

  return (
    <section className="relative py-20 lg:py-28">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-editorial text-primary">Hizmet bölgesi</div>
            <h2 className="mt-3 text-[2.2rem] sm:text-[2.9rem] lg:text-[3.5rem]">
              Avrupa yakasında
              <span className="block display-italic text-muted-foreground">erişimi rahat bir konum.</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground sm:text-base">
              Ana sayfayla diğer sayfalar arasındaki farkı azaltmak için bu bölümü de aynı premium kart
              diliyle topladım.
            </p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block">
              <Button variant="hero" size="lg" className="gap-2">
                <Navigation className="h-4 w-4" />
                Yol Tarifi Al
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {areas.map((area) => (
              <div key={area.name} className="lux-panel-soft p-4">
                <MapPin className="h-4 w-4 text-primary" />
                <div className="mt-3 text-base font-semibold text-foreground">{area.name}</div>
                <div className="mt-1 text-xs leading-5 text-muted-foreground">{area.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
