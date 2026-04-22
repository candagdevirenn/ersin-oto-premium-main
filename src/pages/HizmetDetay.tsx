import { Link, useParams, Navigate } from "react-router-dom";
import {
  Wrench,
  Cog,
  Snowflake,
  CircleDot,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  Receipt,
  Sparkles,
  Gauge,
  Award,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyContactBar from "@/components/StickyContactBar";
import SEO from "@/components/SEO";
import Process from "@/components/Process";
import FinalCTA from "@/components/FinalCTA";
import { Button } from "@/components/ui/button";
import { trackConversion } from "@/lib/tracking";

import bakimImg from "@/assets/service-bakim.jpg";
import motorImg from "@/assets/service-motor.jpg";
import klimaImg from "@/assets/service-klima.jpg";
import lastikImg from "@/assets/service-lastik.jpg";

interface BenefitCard {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface WorkflowStep {
  step: string;
  title: string;
  desc: string;
  duration: string;
}

interface PricePackage {
  name: string;
  desc: string;
  price: string;
  features: string[];
  highlight?: boolean;
}

interface ServiceContent {
  slug: string;
  title: string;
  icon: LucideIcon;
  image: string;
  metaTitle: string;
  metaDesc: string;
  /** 1-cümle hero faydası */
  promise: string;
  /** Hero altı ana açıklama */
  hero: string;
  intro: string;
  /** Hero rozetleri — hizmete özel mikrokanıtlar */
  heroBadges: string[];
  benefits: BenefitCard[];
  sections: { title: string; body: string; items?: string[] }[];
  workflow: WorkflowStep[];
  packages: PricePackage[];
  whyChooseUs: string[];
  faq: { q: string; a: string }[];
}

const SERVICES: Record<string, ServiceContent> = {
  "oto-bakim": {
    slug: "oto-bakim",
    title: "Oto Bakım",
    icon: Wrench,
    image: bakimImg,
    metaTitle: "Oto Bakım Avcılar | Periyodik Bakım — Ersin Oto Servis",
    metaDesc:
      "Avcılar'da periyodik oto bakım: yağ-filtre değişimi, fren, akü ve genel kontrol. Net fiyat, ek ücretsiz teslim. Hemen randevu: 0542 301 51 18",
    promise:
      "Aracınızın ömrünü uzatan, 30+ kontrol noktası ile şeffaf periyodik bakım.",
    hero: "Periyodik bakımdan yağ değişimine kadar üretici servis kitabına uygun, kalem kalem teklifli profesyonel oto bakım.",
    heroBadges: ["30+ kontrol noktası", "Aynı gün teslim", "Yazılı teklif"],
    intro:
      "Oto bakım sadece yağ değiştirmek değildir. Ersin Oto Servis olarak Avcılar'daki müşterilerimize 30+ kontrol noktasından oluşan, üretici servis kitabına uygun, şeffaf bir bakım süreci sunuyoruz. Her işlemden önce yazılı teklif veriyor, onayınız olmadan ekstra bir kalem dokunmuyoruz.",
    benefits: [
      {
        icon: Gauge,
        title: "Performans korunur",
        desc: "Düzenli bakımla motor verimi yüksek kalır, yakıt tüketimi düşer.",
      },
      {
        icon: ShieldCheck,
        title: "Arıza önlenir",
        desc: "Kontrol noktaları sayesinde sorunlar yolda kalmadan tespit edilir.",
      },
      {
        icon: Wallet,
        title: "Değer korunur",
        desc: "Servis geçmişi düzenli araçların ikinci el değeri çok daha yüksek.",
      },
      {
        icon: Award,
        title: "Garantili işçilik",
        desc: "Tüm bakım işlemleri yazılı garanti altındadır.",
      },
    ],
    sections: [
      {
        title: "Periyodik bakımda neler yapılır?",
        body: "Aracınızın km'sine ve modeline göre üretici tablosuna uygun şekilde uygulanır:",
        items: [
          "Motor yağı ve yağ filtresi değişimi",
          "Hava filtresi ve polen filtresi kontrolü/değişimi",
          "Fren balata ve disk aşınma ölçümü",
          "Akü voltaj ve şarj testi",
          "Antifriz, hidrolik ve fren hidroliği seviyesi",
          "Triger, alternatör ve klima kayışı kontrolü",
          "Far ayarı ve elektrik sistemi taraması",
        ],
      },
      {
        title: "Bakımı zamanında yaptırmanın avantajları",
        body: "Düzenli bakım ileride çok daha pahalı motor ve şanzıman arızalarını engeller. Yakıt tüketiminiz düşer, aracınızın ikinci el değeri korunur ve yolda kalma riskiniz minimuma iner.",
      },
    ],
    workflow: [
      { step: "01", title: "Araç kabul", desc: "Km, model ve şikayet bilgileri kaydedilir.", duration: "5 dk" },
      { step: "02", title: "30+ noktada kontrol", desc: "Mekanik ve elektronik kontrol listesi uygulanır.", duration: "30 dk" },
      { step: "03", title: "Yazılı teklif", desc: "Yapılacak işlemler ve net fiyat onayınıza sunulur.", duration: "10 dk" },
      { step: "04", title: "Bakım & teslim", desc: "Onaylanan kalemler uygulanır, araç teslim edilir.", duration: "1-3 saat" },
    ],
    packages: [
      {
        name: "Temel Bakım",
        desc: "Yağ + filtre değişimi ve genel kontrol.",
        price: "Modele göre",
        features: ["Motor yağı + filtre", "Hava filtresi kontrolü", "30 noktada kontrol", "Yazılı rapor"],
      },
      {
        name: "Tam Periyodik Bakım",
        desc: "Üretici servis kitabına uygun, en çok tercih edilen paket.",
        price: "Net teklif",
        features: [
          "Motor yağı + 4 filtre",
          "Fren ve akü testi",
          "Tüm kayış kontrolleri",
          "Klima ön kontrolü dahil",
          "Yazılı garanti",
        ],
        highlight: true,
      },
      {
        name: "Genişletilmiş Servis",
        desc: "Uzun yol veya ileri km araçlar için kapsamlı bakım.",
        price: "Detay için ara",
        features: [
          "Tam periyodik bakım kapsamı",
          "Triger seti kontrolü",
          "Şanzıman yağ kontrolü",
          "Detaylı arıza taraması",
        ],
      },
    ],
    whyChooseUs: [
      "Üretici servis kitabına uygun bakım",
      "Orijinal veya OEM kalitesinde yedek parça",
      "İşlem öncesi yazılı, kalem kalem teklif",
      "Bakım sonrası ücretsiz genel kontrol",
    ],
    faq: [
      {
        q: "Oto bakım kaç km'de bir yapılmalı?",
        a: "Çoğu modern araçta 10.000-15.000 km arası önerilir. Şehir içi yoğun kullanımda bu süre kısalabilir, kesin değer için aracınızın servis kitabını ya da bizi arayın.",
      },
      {
        q: "Bakım ne kadar sürer?",
        a: "Standart periyodik bakım randevu ile ortalama 2-4 saatte tamamlanır ve aynı gün teslim edilir.",
      },
      {
        q: "Fiyat sonradan değişir mi?",
        a: "Hayır. Net fiyat politikamız gereği verdiğimiz teklif son fiyattır. Yeni bir işlem gerekirse onay almadan dokunmayız.",
      },
    ],
  },
  "motor-tamiri": {
    slug: "motor-tamiri",
    title: "Motor Tamiri",
    icon: Cog,
    image: motorImg,
    metaTitle: "Motor Tamiri Avcılar | Arıza Tespiti & Revizyon — Ersin Oto",
    metaDesc:
      "Avcılar'da bilgisayarlı motor arıza tespiti, motor revizyonu ve garantili motor tamiri. Her marka araç. 0542 301 51 18",
    promise: "Bilgisayarlı teşhis + 20 yıllık ustalıkla, doğru tespit ve kalıcı çözüm.",
    hero: "Motor lambası, güç kaybı, anormal ses — kaynağı bulup gereksiz parça değişimine girmeden çözüyoruz.",
    heroBadges: ["OBD-II tarama", "Garantili işçilik", "Her marka motor"],
    intro:
      "Motor lambası yanıyor, araç güç kaybediyor, anormal ses veya titreşim mi var? Modern teşhis cihazlarımız ve 20+ yıllık ustalık tecrübemizle Avcılar bölgesinde her marka aracın motor arızasını doğru tespit edip, gereksiz parça değişimine girmeden çözüyoruz.",
    benefits: [
      {
        icon: Gauge,
        title: "Doğru teşhis",
        desc: "Bilgisayarlı arıza tarama (OBD-II) + ustalık ile kaynak doğru bulunur.",
      },
      {
        icon: Wallet,
        title: "Gereksiz değişim yok",
        desc: "Önce sorunu bul, sonra çöz — 'olmazsa şu olabilir' yaklaşımı yok.",
      },
      {
        icon: ShieldCheck,
        title: "Yazılı garanti",
        desc: "Motor tamirinde işçilik ve parçalar yazılı garanti altındadır.",
      },
      {
        icon: Award,
        title: "20+ yıl tecrübe",
        desc: "Her marka motor revizyonu ve teşhisinde uzman ekip.",
      },
    ],
    sections: [
      {
        title: "Hangi motor arızalarına bakıyoruz?",
        body: "",
        items: [
          "Motor arıza ışığı (check engine) tespiti ve sıfırlama",
          "Triger seti ve devirdaim değişimi",
          "Conta yanması, sızdırmazlık tamiri",
          "Turbo ve enjektör arızaları",
          "Marş, alternatör, akü problemleri",
          "Motor revizyonu (üst-alt revizyon)",
          "Egzoz ve katalitik konvertör",
        ],
      },
      {
        title: "Önce teşhis, sonra teklif",
        body: "Asla 'şuna bakalım, olmazsa şu olabilir' yaklaşımı yok. Önce bilgisayarlı tarama ve usta gözüyle teşhis yapılır, ardından size yazılı bir iş ve fiyat teklifi sunulur. Onayınız olmadan motoru sökmüyoruz.",
      },
    ],
    workflow: [
      { step: "01", title: "Şikayet dinleme", desc: "Belirtileri ve aracınızın geçmişini öğreniyoruz.", duration: "10 dk" },
      { step: "02", title: "Bilgisayarlı tarama", desc: "OBD-II ile elektronik arıza kodları okunur.", duration: "20 dk" },
      { step: "03", title: "Usta teşhisi", desc: "Mekanik kontrol ve test sürüşü ile teyit edilir.", duration: "30-60 dk" },
      { step: "04", title: "Yazılı teklif", desc: "Onay sonrası işlem başlar, ek ücret çıkmaz.", duration: "Anında" },
    ],
    packages: [
      {
        name: "Arıza Tespiti",
        desc: "Sadece nedeni bulmak için bilgisayarlı tarama.",
        price: "Ücretsiz",
        features: ["OBD-II tarama", "Hata kodu raporu", "Sözel teşhis", "Teklif paylaşımı"],
      },
      {
        name: "Motor Revizyonu",
        desc: "Üst veya alt revizyon — kapsamlı motor yenileme.",
        price: "Net teklif",
        features: [
          "Tam söküm ve temizlik",
          "Conta + segman + sübap",
          "Test sürüşü ve kontrol",
          "Yazılı işçilik garantisi",
        ],
        highlight: true,
      },
      {
        name: "Spesifik Arıza Tamiri",
        desc: "Triger, turbo, enjektör gibi tek noktalı işlemler.",
        price: "İşleme göre",
        features: ["Hedeflenen arıza onarımı", "Orijinal/OEM parça", "Garantili montaj", "Sonrası kontrol"],
      },
    ],
    whyChooseUs: [
      "Bilgisayarlı arıza tespiti (OBD-II)",
      "Tüm marka motor revizyonu",
      "Garantili işçilik",
      "İşlem öncesi yazılı teklif",
    ],
    faq: [
      {
        q: "Motor revizyonu fiyatı ne kadar?",
        a: "Aracınızın markası, motor tipi ve hasar boyutuna göre değişir. Net fiyat için arayın ya da WhatsApp'tan ruhsat fotoğrafı gönderin, aynı gün teklif verelim.",
      },
      {
        q: "Arıza tespiti ücretli mi?",
        a: "Standart bilgisayarlı arıza okuma ücretsizdir. Detaylı sökümlü teşhis gerekiyorsa öncesinde size bilgi verilir.",
      },
      {
        q: "Motor tamirine garanti veriyor musunuz?",
        a: "Evet, yapılan işçilik ve kullanılan parçalar yazılı garanti altındadır.",
      },
    ],
  },
  "klima-servisi": {
    slug: "klima-servisi",
    title: "Klima Servisi",
    icon: Snowflake,
    image: klimaImg,
    metaTitle: "Oto Klima Servisi Avcılar | Gaz Dolumu & Bakım — Ersin Oto",
    metaDesc:
      "Avcılar oto klima servisi: gaz dolumu, antibakteriyel temizlik, kompresör tamiri. Hızlı servis ve net fiyat. 0542 301 51 18",
    promise: "Yazın serin, kışın berrak cam. Hassas terazi ile doğru gaz dolumu.",
    hero: "Klima dolumundan kompresör tamirine, antibakteriyel temizlikten kaçak tespitine — kapsamlı klima servisi.",
    heroBadges: ["R134a + R1234yf", "Antibakteriyel temizlik", "30-60 dk hızlı servis"],
    intro:
      "Klima sadece yazlık bir konfor değil — kışın da camlarınızın buğusunu açan, sürüş güvenliğinin parçasıdır. Yıllık klima bakımıyla hem soğutma performansını korur hem de kötü kokuya neden olan bakteri üremesini önlersiniz.",
    benefits: [
      {
        icon: Snowflake,
        title: "Tam soğutma",
        desc: "Hassas terazi ile doğru miktar gaz dolumu, ilk günkü performans.",
      },
      {
        icon: ShieldCheck,
        title: "Sağlıklı hava",
        desc: "Antibakteriyel temizlik ile kötü koku ve alerjen üremesi önlenir.",
      },
      {
        icon: Clock,
        title: "Hızlı servis",
        desc: "Standart gaz dolumu 30-60 dakika; antibakteriyel ile 1-2 saat.",
      },
      {
        icon: Wallet,
        title: "Kompresör onarımı",
        desc: "Komple değişim yerine onarım seçenekleri ile bütçe dostu çözüm.",
      },
    ],
    sections: [
      {
        title: "Klima servisinde neler yapıyoruz?",
        body: "",
        items: [
          "R134a ve R1234yf klima gazı dolumu",
          "Sızdırmazlık testi ve kaçak tespiti",
          "Klima kompresör arıza tespiti ve tamiri",
          "Klima radyatörü (kondenser) temizliği",
          "Antibakteriyel buhar/ozon temizliği",
          "Polen filtresi değişimi",
        ],
      },
      {
        title: "Klima ne zaman bakım ister?",
        body: "Soğutma eskisi gibi değilse, açıldığında kötü koku geliyorsa, kompresörden anormal ses duyuyorsanız ya da en son bakımının üzerinden 1 yılı geçtiyse klima servisi zamanı gelmiştir.",
      },
    ],
    workflow: [
      { step: "01", title: "Soğutma testi", desc: "Mevcut çıkış sıcaklığı ve basınç ölçülür.", duration: "10 dk" },
      { step: "02", title: "Kaçak / koku kontrolü", desc: "Sızdırmazlık ve filtre durumu incelenir.", duration: "15 dk" },
      { step: "03", title: "Vakum + dolum", desc: "Vakum sonrası terazili tam dolum yapılır.", duration: "30 dk" },
      { step: "04", title: "Doğrulama", desc: "Tekrar test, raporla teslim.", duration: "10 dk" },
    ],
    packages: [
      {
        name: "Klima Gaz Dolumu",
        desc: "Vakum + terazili gaz dolumu.",
        price: "Net teklif",
        features: ["R134a / R1234yf", "Vakum kontrolü", "Soğutma testi", "Garantili dolum"],
      },
      {
        name: "Tam Klima Bakımı",
        desc: "Gaz + antibakteriyel + filtre — sezon başı için ideal.",
        price: "Net teklif",
        features: [
          "Gaz dolumu",
          "Antibakteriyel temizlik",
          "Polen filtresi değişimi",
          "Kondenser temizliği",
        ],
        highlight: true,
      },
      {
        name: "Klima Tamiri",
        desc: "Kompresör, kaçak ve elektrik arıza tamiri.",
        price: "Detay için ara",
        features: ["Kompresör onarımı", "Kaçak tespiti", "Elektrik kontrolü", "Yazılı garanti"],
      },
    ],
    whyChooseUs: [
      "Hassas terazi ile doğru gaz miktarı",
      "Antibakteriyel temizlik ile sağlıklı hava",
      "Kompresör onarımı (komple değişime alternatif)",
      "Net fiyat — sürpriz parça yok",
    ],
    faq: [
      {
        q: "Klima gazı ne sıklıkla dolmalı?",
        a: "Sızıntı yoksa 2-3 yılda bir kontrol önerilir. Soğutma performansı düştüyse hemen kontrole getirin.",
      },
      {
        q: "Klima kötü kokuyor, sebebi ne?",
        a: "Genellikle evaporatörde biriken nem ve bakteridir. Antibakteriyel temizlikle bir seansta çözülür.",
      },
      {
        q: "Klima servisi ne kadar sürer?",
        a: "Standart gaz dolumu ve kontrol 30-60 dakika. Antibakteriyel temizlikle birlikte 1-2 saat.",
      },
    ],
  },
  "lastik-hizmetleri": {
    slug: "lastik-hizmetleri",
    title: "Lastik Hizmetleri",
    icon: CircleDot,
    image: lastikImg,
    metaTitle: "Lastik Servisi Avcılar | Balans, Rot, Lastik Değişimi — Ersin Oto",
    metaDesc:
      "Avcılar lastik servisi: lastik değişimi, balans, rot ayarı, mevsimlik lastik depolama. Hızlı ve uygun fiyatlı. 0542 301 51 18",
    promise: "Lastik, balans, rot ve depolama — yolda güvende kalmanın temel adımları.",
    hero: "Tüm marka lastiklerde değişim, hassas balans-rot ve mevsimlik depolama tek adreste.",
    heroBadges: ["3D rot ayarı", "Aynı gün servis", "Tüm markalar"],
    intro:
      "Lastik aracınızın yolla tek temas noktası. Doğru basınç, doğru rot-balans ayarı ve mevsimine uygun lastik; hem yakıt tüketiminizi düşürür hem de kazaları önler. Avcılar'daki müşterilerimize hızlı ve dürüst lastik hizmetleri sunuyoruz.",
    benefits: [
      {
        icon: ShieldCheck,
        title: "Yol güvenliği",
        desc: "Doğru rot-balans ile direksiyon hakimiyeti ve fren mesafesi optimize.",
      },
      {
        icon: Wallet,
        title: "Yakıt tasarrufu",
        desc: "Düzgün ayarlanmış lastikler %5'e kadar yakıt tasarrufu sağlar.",
      },
      {
        icon: Clock,
        title: "Hızlı servis",
        desc: "Lastik değişimi + balans yaklaşık 30-45 dakika içinde tamamlanır.",
      },
      {
        icon: Award,
        title: "Profesyonel ekipman",
        desc: "Bilgisayarlı balans ve 3D/lazerli rot cihazları kullanıyoruz.",
      },
    ],
    sections: [
      {
        title: "Sunduğumuz lastik hizmetleri",
        body: "",
        items: [
          "Tüm marka yaz, kış ve dört mevsim lastik satışı",
          "Lastik değişimi ve montajı",
          "Bilgisayarlı balans ayarı",
          "Rot ayarı (3D / lazerli)",
          "Lastik tamiri (yamasız ve yamalı)",
          "Mevsimlik lastik depolama",
          "Akü, jant ve supap kontrolü",
        ],
      },
      {
        title: "Rot-balans neden önemli?",
        body: "Direksiyon titriyor, araç bir tarafa çekiyor ya da lastikleriniz tek taraftan aşınıyorsa rot ya da balans bozuktur. Düzeltilmediğinde yeni lastik bile kısa sürede kullanılmaz hâle gelir.",
      },
    ],
    workflow: [
      { step: "01", title: "Lastik & jant kontrolü", desc: "Diş derinliği, yan duvar ve jant durumu incelenir.", duration: "10 dk" },
      { step: "02", title: "Söküm + montaj", desc: "Profesyonel makineyle lastik takılır, supap yenilenir.", duration: "15 dk" },
      { step: "03", title: "Bilgisayarlı balans", desc: "Her tekerleğe hassas ağırlık ayarı yapılır.", duration: "10 dk" },
      { step: "04", title: "Rot ayarı (opsiyonel)", desc: "Gerekiyorsa 3D rot cihazıyla geometri ayarlanır.", duration: "20 dk" },
    ],
    packages: [
      {
        name: "Lastik Değişim + Balans",
        desc: "4 lastik söküm/montaj ve bilgisayarlı balans.",
        price: "Net teklif",
        features: ["4 lastik montaj", "4 tekerlek balans", "Supap değişimi", "Basınç ayarı"],
      },
      {
        name: "Tam Geometri Paketi",
        desc: "Lastik + balans + 3D rot ayarı, en çok tercih edilen.",
        price: "Net teklif",
        features: [
          "4 lastik montaj + balans",
          "3D / lazer rot ayarı",
          "Diş derinliği raporu",
          "Yazılı garanti",
        ],
        highlight: true,
      },
      {
        name: "Mevsimlik Depolama",
        desc: "Yaz/kış lastiklerinizi sezonda saklıyoruz.",
        price: "Sezonluk",
        features: ["Etiketli depolama", "Kuru ve serin ortam", "Sezon başı hatırlatma", "Ücretsiz teslim"],
      },
    ],
    whyChooseUs: [
      "Bilgisayarlı balans ve hassas rot ayarı",
      "Lastik depolama: kuru, sıcaklığı kontrollü ortam",
      "Aynı gün hızlı servis",
      "Net fiyat, ek ücretsiz teslim",
    ],
    faq: [
      {
        q: "Lastiklerimi ne zaman değiştirmeliyim?",
        a: "Diş derinliği 1.6 mm altına düştüyse, yan duvarda çatlak veya şişme varsa ya da üretim tarihinden 6 yıl geçtiyse değişim zamanıdır.",
      },
      {
        q: "Kış lastiği ne zaman takılmalı?",
        a: "Sıcaklık düzenli olarak +7°C altına düşmeye başladığında, genelde Kasım başı.",
      },
      {
        q: "Lastik depolamak ücretli mi?",
        a: "Mevsimlik depolama hizmetimiz uygun fiyatlı ve aldığınız lastiklerde kampanyalı sunulur. Detay için arayın.",
      },
    ],
  },
};

const HizmetDetay = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? SERVICES[slug] : undefined;

  if (!service) {
    return <Navigate to="/hizmetler" replace />;
  }

  const Icon = service.icon;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} — Avcılar`,
    serviceType: service.title,
    provider: {
      "@type": "AutoRepair",
      name: "Ersin Oto Servis",
      telephone: "+905423015118",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Parseller Mah, Mimar Sinan Cd. No:15a",
        addressLocality: "Avcılar",
        addressRegion: "İstanbul",
        addressCountry: "TR",
      },
    },
    areaServed: "Avcılar, İstanbul",
    description: service.metaDesc,
    mainEntity: {
      "@type": "FAQPage",
      mainEntity: service.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20 sm:pb-0">
      <SEO
        title={service.metaTitle}
        description={service.metaDesc}
        canonical={`/hizmetler/${service.slug}`}
        jsonLd={jsonLd}
      />
      <Header />

      <main>
        {/* HERO — split layout with image */}
        <section className="relative pt-32 pb-12 lg:pt-36 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 grid-pattern opacity-15" />
          <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-glow" />

          <div className="container relative">
            <nav className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
              <Link to="/" className="hover:text-primary transition-smooth">Anasayfa</Link>
              <span className="mx-2">/</span>
              <Link to="/hizmetler" className="hover:text-primary transition-smooth">Hizmetler</Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">{service.title}</span>
            </nav>

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: copy */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-cta">
                    <Icon className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold tracking-widest uppercase">
                    Avcılar / İstanbul
                  </span>
                </div>

                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-5 leading-[1.05]">
                  <span className="text-gradient-primary">{service.title}</span>
                </h1>

                {/* 1-cümle promise */}
                <p className="text-xl sm:text-2xl text-foreground/95 font-display font-medium mb-4 leading-snug max-w-2xl">
                  {service.promise}
                </p>

                <p className="text-base text-muted-foreground max-w-2xl mb-7 leading-relaxed">
                  {service.hero}
                </p>

                {/* Trust badges */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.heroBadges.map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/80 backdrop-blur border border-border text-xs font-semibold text-foreground/90"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:+905423015118"
                    onClick={() => trackConversion("call", { location: `service_${service.slug}_hero` })}
                  >
                    <Button variant="hero" size="xl" className="gap-2 w-full sm:w-auto">
                      <Phone className="w-5 h-5" /> Hemen Ara
                    </Button>
                  </a>
                  <a
                    href={`https://wa.me/905423015118?text=${encodeURIComponent(`Merhaba, ${service.title} hizmeti için bilgi almak istiyorum.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion("whatsapp", { location: `service_${service.slug}_hero` })}
                  >
                    <Button variant="whatsapp" size="xl" className="gap-2 w-full sm:w-auto">
                      <MessageCircle className="w-5 h-5" /> WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* Right: image */}
              <div className="lg:col-span-5 relative">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border shadow-elegant">
                  <img
                    src={service.image}
                    alt={`${service.title} — Avcılar Ersin Oto Servis`}
                    width={1280}
                    height={896}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />

                  {/* Floating badge */}
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-card/85 backdrop-blur-xl border border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                          Ortalama yanıt süresi
                        </div>
                        <div className="font-display font-bold text-foreground">5 dakika</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-8 -right-8 w-40 h-40 bg-primary/30 blur-3xl rounded-full -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="pb-12">
          <div className="container">
            <div className="rounded-2xl border border-primary/20 bg-card/60 backdrop-blur-md grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {[
                { icon: Receipt, label: "Net fiyat — yazılı teklif" },
                { icon: ShieldCheck, label: "Ek ücret yok" },
                { icon: Clock, label: "Aynı gün teslim" },
              ].map(({ icon: I, label }) => (
                <div key={label} className="flex items-center gap-3 p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <I className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS — 4 kart */}
        <section className="py-16 lg:py-20">
          <div className="container">
            <div className="max-w-2xl mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold tracking-widest uppercase mb-4">
                Bu hizmetin faydaları
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl">
                Neden{" "}
                <span className="text-gradient-primary">{service.title.toLowerCase()}</span>{" "}
                aksatılmamalı?
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.benefits.map((b) => (
                <div
                  key={b.title}
                  className="group p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/40 transition-smooth hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-gradient-primary group-hover:border-transparent transition-smooth">
                    <b.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-smooth" />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2 text-foreground">{b.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed content + sidebar */}
        <section className="py-14 lg:py-20">
          <div className="container grid lg:grid-cols-3 gap-10">
            <article className="lg:col-span-2 space-y-12">
              <p className="text-lg leading-relaxed text-foreground/90">{service.intro}</p>

              {service.sections.map((sec) => (
                <div key={sec.title}>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl mb-4 text-foreground">
                    {sec.title}
                  </h2>
                  {sec.body && (
                    <p className="text-muted-foreground leading-relaxed mb-4">{sec.body}</p>
                  )}
                  {sec.items && (
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {sec.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-foreground/90 p-3 rounded-lg bg-card/40 border border-border/60"
                        >
                          <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 h-fit space-y-5">
              <div className="p-6 rounded-2xl bg-gradient-card border border-border">
                <h3 className="font-display font-bold text-lg mb-4">Neden Ersin Oto Servis?</h3>
                <ul className="space-y-3">
                  {service.whyChooseUs.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-hero border border-primary/30 shadow-elegant">
                <div className="text-xs uppercase tracking-widest text-primary font-bold mb-2">
                  Hızlı Randevu
                </div>
                <h3 className="font-display font-bold text-xl mb-4">
                  Aracınız için fiyat almak ister misiniz?
                </h3>
                <div className="space-y-2.5">
                  <a
                    href="tel:+905423015118"
                    onClick={() => trackConversion("call", { location: `service_${service.slug}_sidebar` })}
                    className="block"
                  >
                    <Button variant="hero" size="default" className="w-full gap-2">
                      <Phone className="w-4 h-4" /> 0542 301 51 18
                    </Button>
                  </a>
                  <a
                    href={`https://wa.me/905423015118?text=${encodeURIComponent(`Merhaba, ${service.title} fiyatı için bilgi alabilir miyim?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion("whatsapp", { location: `service_${service.slug}_sidebar` })}
                    className="block"
                  >
                    <Button variant="whatsapp" size="default" className="w-full gap-2">
                      <MessageCircle className="w-4 h-4" /> WhatsApp'tan Yaz
                    </Button>
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-card border border-border">
                <h3 className="font-display font-bold text-base mb-3">Diğer Hizmetler</h3>
                <ul className="space-y-2 text-sm">
                  {Object.values(SERVICES)
                    .filter((s) => s.slug !== service.slug)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/hizmetler/${s.slug}`}
                          className="flex items-center justify-between text-muted-foreground hover:text-primary transition-smooth"
                        >
                          <span>{s.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* WORKFLOW — hizmete özel iş akışı */}
        <section className="py-20 lg:py-24 bg-gradient-to-b from-background via-secondary/20 to-background">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold tracking-widest uppercase mb-4">
                Hizmet İş Akışı
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
                {service.title} adım adım{" "}
                <span className="text-gradient-primary">nasıl ilerliyor?</span>
              </h2>
              <p className="text-muted-foreground">
                Her aşamada size haber veriyoruz — sürpriz yok.
              </p>
            </div>

            <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
              {service.workflow.map((w) => (
                <div
                  key={w.step}
                  className="relative p-6 rounded-2xl bg-card/80 backdrop-blur border border-border hover:border-primary/40 transition-smooth"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-full bg-gradient-primary text-primary-foreground font-display font-bold flex items-center justify-center shadow-cta text-sm">
                      {w.step}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded-full">
                      <Clock className="w-3 h-3" /> {w.duration}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base mb-1.5 text-foreground">{w.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PACKAGES — örnek paket önerileri */}
        <section className="py-20 lg:py-24">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold tracking-widest uppercase mb-4">
                Paket Önerileri
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
                İhtiyacınıza göre{" "}
                <span className="text-gradient-primary">esnek seçenekler</span>.
              </h2>
              <p className="text-muted-foreground">
                Net fiyatlar aracınızın markası ve modeline göre belirlenir — telefonla anında öğrenin.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {service.packages.map((p) => (
                <div
                  key={p.name}
                  className={`relative p-7 rounded-2xl border transition-smooth hover:-translate-y-1 ${
                    p.highlight
                      ? "bg-gradient-hero border-primary/40 shadow-elegant"
                      : "bg-gradient-card border-border hover:border-primary/30"
                  }`}
                >
                  {p.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest shadow-cta">
                      En çok tercih edilen
                    </div>
                  )}
                  <h3 className="font-display font-bold text-xl mb-2 text-foreground">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{p.desc}</p>
                  <div className="mb-6 pb-5 border-b border-border">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">
                      Fiyat
                    </div>
                    <div className="font-display font-bold text-2xl text-gradient-primary">{p.price}</div>
                  </div>
                  <ul className="space-y-2.5 mb-6">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="tel:+905423015118"
                    onClick={() =>
                      trackConversion("call", {
                        location: `service_${service.slug}_package_${p.name}`,
                      })
                    }
                    className="block"
                  >
                    <Button
                      variant={p.highlight ? "hero" : "outline"}
                      size="default"
                      className="w-full gap-2"
                    >
                      <Phone className="w-4 h-4" /> Net Fiyat Al
                    </Button>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-20">
          <div className="container max-w-3xl">
            <div className="text-center mb-10">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold tracking-widest uppercase mb-4">
                Sıkça Sorulanlar
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl">
                {service.title} hakkında{" "}
                <span className="text-gradient-primary">SSS</span>
              </h2>
            </div>
            <div className="space-y-4">
              {service.faq.map((f, idx) => (
                <details
                  key={f.q}
                  className="group p-5 rounded-xl bg-gradient-card border border-border hover:border-primary/30 transition-smooth"
                >
                  <summary className="cursor-pointer font-semibold text-foreground flex items-center justify-between gap-4">
                    {f.q}
                    <span className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>

                  <div className="mt-5 pt-4 border-t border-border/60 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href="tel:+905423015118"
                      onClick={() =>
                        trackConversion("call", {
                          location: `service_${service.slug}_faq_${idx + 1}`,
                        })
                      }
                      className="flex-1"
                    >
                      <Button variant="hero" size="default" className="w-full gap-2">
                        <Phone className="w-4 h-4" /> Hemen Ara
                      </Button>
                    </a>
                    <a
                      href={`https://wa.me/905423015118?text=${encodeURIComponent(
                        `Merhaba, ${service.title} hakkında "${f.q}" sorusu için bilgi alabilir miyim?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversion("whatsapp", {
                          location: `service_${service.slug}_faq_${idx + 1}`,
                        })
                      }
                      className="flex-1"
                    >
                      <Button variant="whatsapp" size="default" className="w-full gap-2">
                        <MessageCircle className="w-4 h-4" /> WhatsApp'tan Yaz
                      </Button>
                    </a>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Process />
        <FinalCTA />
      </main>

      <Footer />
      <StickyContactBar />
    </div>
  );
};

export default HizmetDetay;
