# Ersin Oto Servis - Premium Auto Shop Website

Avcılar'da güvenilir oto servisi için premium web sitesi. React, TypeScript, Tailwind CSS ve Vite ile geliştirildi.

## 🚀 Özellikler

- ⚡ **Hızlı Performans** - Vite tabanlı ultra-hızlı build
- 🎨 **Modern Tasarım** - Tailwind CSS ve Shadcn/ui bileşenleri
- 📱 **Responsive** - Tüm cihazlara uyumlu tasarım
- 🌙 **Dark Mode** - Tema desteği
- 📊 **SEO Optimized** - React Helmet ile meta tags yönetimi
- 🧪 **Test Hazır** - Vitest ve Testing Library
- 🔧 **TypeScript** - Tam type safety
- 🎯 **Accessibility** - WCAG uyumlu bileşenler

## 📋 Gereksinimler

- Node.js 16+ 
- npm veya pnpm

## 🛠️ Kurulum

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# Production build oluşturun
npm run build

# Build'i ön izlemek için
npm run preview

# Testleri çalıştırın
npm run test
```

## 📝 NPM Scripts

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Vite dev sunucusunu başlat |
| `npm run build` | Production build oluştur |
| `npm run build:dev` | Development modunda build oluştur |
| `npm run lint` | ESLint ile kod kontrol et |
| `npm run preview` | Build'i local olarak ön izle |
| `npm run test` | Testleri çalıştır |
| `npm run test:watch` | Testleri watch modunda çalıştır |

## 🚀 Vercel'e Deployment

Bu proje Vercel'e otomatik olarak deploy edilebilir.

### Adım 1: GitHub'a Yükleyin

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/ersin-s-premium-auto.git
git push -u origin main
```

### Adım 2: Vercel'de Deploy Edin

#### Seçenek A: Vercel CLI ile

```bash
# Vercel CLI'yi yükleyin
npm i -g vercel

# Deploy edin
vercel
```

#### Seçenek B: Vercel Web Dashboard ile

1. [Vercel.com](https://vercel.com)'e gidin
2. "Add New Project" butonuna tıklayın
3. GitHub repo'nuzu seçin
4. Settings'i yapılandırın:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. "Deploy" butonuna tıklayın

### Vercel Konfigürasyonu

`vercel.json` dosyası otomatik olarak yapılandırılmıştır:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Ortam Değişkenleri (Vercel)

Vercel Dashboard'da ortam değişkenleri eklemek için:

1. Project Settings → Environment Variables
2. Aşağıdaki değişkenleri ekleyin (gerekirse):
   - `VITE_API_URL` - API endpoint URL'i

## 📁 Proje Yapısı

```
src/
├── components/          # React bileşenleri
│   ├── ui/             # Shadcn/ui bileşenleri
│   └── ...
├── pages/              # Sayfa bileşenleri
├── assets/             # Resimler ve statik dosyalar
├── hooks/              # Custom React hooks
├── lib/                # Utility fonksiyonlar
├── App.tsx             # Ana uygulama bileşeni
├── main.tsx            # Entry point
└── index.css           # Global stiller
```

## 🔧 Teknoloji Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Routing**: React Router v6
- **Form Management**: React Hook Form
- **State Management**: TanStack React Query
- **Testing**: Vitest + Testing Library
- **Linting**: ESLint

## 🎨 Tasarım Sistemi

- **Color Scheme**: Modern ve profesyonel
- **Typography**: DM Sans ve Fraunces fontları
- **Components**: Shadcn/ui tabanlı (Radix UI + Tailwind)
- **Animations**: Smooth transitions ve CSS animations

## 📱 Responsive Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🔒 Güvenlik

- ✅ HTTPS her zaman etkindir (Vercel)
- ✅ Ortam değişkenleri güvenli
- ✅ SPA routing ile iframe enjeksiyonu yok
- ✅ Content Security Policy headers

## 🐛 Hata Ayıklama

### Development'ta

```bash
# Source maps ile debug edin
npm run dev

# VS Code'da breakpoint ayarlayabilirsiniz
```

### Production'da

1. Vercel Dashboard'da "Deployments" seçin
2. Logs'u kontrol edin
3. "View Functions" ile server logs'u görün

## 📞 İletişim & Destek

- Email: support@example.com
- Phone: +90 542 301 5118
- Web: https://ersin-auto-servis.vercel.app

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Bu repo'yu fork edin
2. Feature branch'i oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişiklikleri commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'i push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

---

**Son Güncelleme**: April 2026
**Vercel Ready**: ✅ Evet
