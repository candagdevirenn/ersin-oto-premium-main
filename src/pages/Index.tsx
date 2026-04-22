import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import BrandsMarquee from "@/components/BrandsMarquee";
import Testimonials from "@/components/Testimonials";
import ServiceAreas from "@/components/ServiceAreas";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyContactBar from "@/components/StickyContactBar";
import SEO from "@/components/SEO";

const homeFaq = [
  {
    q: "Randevu almadan gelebilir miyim?",
    a: "Evet, gelebilirsiniz. Ancak yoğun günlerde bekleme olabilir. Telefon veya WhatsApp ile randevu alırsanız aracınızı bekletmeden teslim ediyoruz.",
  },
  {
    q: "Verdiğiniz fiyat sonradan değişir mi?",
    a: "Hayır. Net fiyat politikamız gereği işlem öncesi yazılı, kalem kalem teklif veriyoruz. Onayınız olmadan ek bir kalem dokunmayız — verdiğimiz fiyat son fiyattır.",
  },
  {
    q: "Yedek parça orijinal mi?",
    a: "Tercih size ait. Orijinal, OEM (üretici fabrikası kalitesinde) veya muadil parça seçenekleri arasından bütçenize ve aracınıza uygun olanı birlikte belirliyoruz.",
  },
  {
    q: "Hangi marka araçlara servis veriyorsunuz?",
    a: "Volkswagen, BMW, Mercedes, Audi, Renault, Peugeot, Citroën, Ford, Opel, Fiat, Hyundai, Kia, Toyota, Honda ve daha pek çok Avrupa, Asya ve Amerikan marka binek araca servis veriyoruz.",
  },
  {
    q: "Aracım aynı gün teslim olur mu?",
    a: "Standart bakım, klima, lastik ve birçok ufak tamiratta evet. Detaylı motor revizyonu gibi işlerde süre değişebilir, baştan size net bir teslim zamanı veriyoruz.",
  },
  {
    q: "Garanti veriyor musunuz?",
    a: "Evet. Yapılan tüm işçilik ve takılan parçalar yazılı garanti altındadır.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20 sm:pb-0">
      <SEO
        title="Ersin Oto Servis | Avcılar'da Güvenilir Oto Servis & Tamir"
        description="Avcılar'ın güvenilir oto servisi. Oto bakım, motor tamiri, klima servisi ve lastik hizmetleri. Net fiyat, ek ücret yok. Hemen arayın: 0542 301 51 18"
        canonical="/"
      />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Process />
        <WhyChooseUs />
        <BrandsMarquee />
        <About />
        <Testimonials />
        <ServiceAreas />
        <FAQSection items={homeFaq} title="Sıkça Sorulan Sorular" />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <StickyContactBar />
    </div>
  );
};

export default Index;
