# Vercel Deployment Checklist & Notes

## ✅ Proje Kurulum Kontrol Listesi

### Vercel Uyumluluğu
- [x] **Vite Framework** - Doğru şekilde yapılandırılmış
- [x] **Build Output** - `dist` klasörü
- [x] **Package Manager** - npm kullanılıyor
- [x] **Node.js Version** - 16+ uyumlu
- [x] **SPA Routing** - React Router ile `vercel.json` rewrites'ı eklendi

### Konfigürasyon Dosyaları
- [x] `vercel.json` - Build ve deployment ayarları
- [x] `.vercelignore` - Yüklenecek dosyaları optimize etme
- [x] `.env.example` - Ortam değişkenleri şablonu
- [x] `package.json` - Doğru scripts ve dependencies

### Build & Deploy
- [x] `npm run build` - Production build komutu
- [x] `npm run dev` - Development server komutu
- [x] `npm install` - Dependency yükleme komutu
- [x] TypeScript - Type safety sağlı
- [x] ESLint - Code quality sağlı

## 📋 Vercel Dashboard Ayarları

### 1. Proje Oluşturma
```
Settings → General
- Framework: Vite (otomatik tespit edilecek)
- Build Command: npm run build
- Output Directory: dist
- Install Command: npm install
```

### 2. Ortam Değişkenleri
```
Settings → Environment Variables

Örneğin:
- VITE_API_URL: https://api.example.com
```

### 3. Domains
```
Settings → Domains
- Custom domain ekleyin (isteğe bağlı)
- SSL/TLS otomatik (Vercel sağlıyor)
```

### 4. Analytics
```
Settings → Analytics
- Vercel Web Analytics etkinleştirin (isteğe bağlı)
```

## 🚀 Deployment Adımları

### GitHub Üzerinden Deploy

1. **Repo'yu Hazırla**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Vercel ready"
   git branch -M main
   git remote add origin https://github.com/your-username/ersin-auto-servis.git
   git push -u origin main
   ```

2. **Vercel'de Bağlan**
   - https://vercel.com/new
   - GitHub repo'nuzu seçin
   - Otomatik algılanan ayarları onaylayın
   - Deploy'a tıklayın

3. **Custom Domain (İsteğe Bağlı)**
   - DNS ayarlarını yapılandırın
   - Vercel'de domain ekleyin

### CLI Üzerinden Deploy

```bash
# 1. Vercel CLI yükle
npm install -g vercel

# 2. Vercel'e giriş yap
vercel login

# 3. Deploy et
vercel

# 4. Production'a deploy et
vercel --prod
```

## 🔍 Vercel Özellikler

### Otomatik Özellikleri
- ✅ HTTPS/SSL (Gratis, otomatik)
- ✅ Global CDN (Tüm dünya)
- ✅ Auto-scaling (İhtiyaca göre)
- ✅ CI/CD (GitHub push otomatik deploy)
- ✅ Preview URLs (Her PR için)
- ✅ Analytics (Vercel Analytics)

### İzleme
- Vercel Dashboard'dan deployment logs'unu görüntüleyin
- "Deployments" sekmesinde tüm deploy'ları görebilirsiniz
- Build hatalarını hemen görüntüleyin

## 🐛 Yaygın Problemler ve Çözümler

### Problem: Build Hatası "Module not found"
**Çözüm:**
1. `package-lock.json` dosyasının güncel olduğundan emin olun
2. Vercel'de `npm ci` yerine `npm install` kullanılıyor
3. Bağımlılıkları lokal olarak kontrol edin: `npm install && npm run build`

### Problem: CSS/Style'lar yüklenmiyor
**Çözüm:**
1. Tailwind CSS yapılandırması doğru kontrol edin
2. Vercel'de environment variables doğru ayarlı mı kontrol edin
3. Build output'ta CSS dosyaları var mı kontrol edin

### Problem: Routing çalışmıyor (404 hataları)
**Çözüm:**
1. `vercel.json` dosyası doğru konfigüre edilmiş mi kontrol edin
2. `rewrites` ayarı SPA routing'i desteklemeli
3. Vercel API routes kullanmıyoruz, sadece static SPA

### Problem: Environment variables tanınmıyor
**Çözüm:**
1. Vercel Dashboard'da "Settings → Environment Variables" kontrol edin
2. Variable adı VITE_ ile başlamalı
3. Redeploy edin ortam değişkenlerini ekledikten sonra

## 📊 Performance İpuçları

### Build Zamanını İyileştirme
- Unused dependencies kaldırın
- Large assets'i optimize edin (image optimization)
- Lazy loading kullanın

### Runtime Performance
- Code splitting (React Router lazy)
- Image optimization (next/image benzeri)
- Bundle size monitoring (Vercel Analytics)

### Lighthouse Scores
- Local olarak test edin: `npm run build && npm run preview`
- Vercel Analytics kullanın

## 🔐 Güvenlik Kontrol Listesi

- [x] HTTPS etkin (Vercel tarafından)
- [x] Ortam değişkenleri güvenli saklanıyor
- [x] API keys expose edilmemiş
- [x] `.env.local` dosyası `.gitignore`'da
- [x] Package vulnerabilities kontrol edin: `npm audit`

## 📈 Monitoring ve Analytics

### Vercel Analytics
- Dashboard'da "Analytics" sekmesini kullanın
- Performance metrics görüntüleyin
- Error tracking (isteğe bağlı)

### Google Analytics (İsteğe Bağlı)
```bash
npm install gtag

# .env.example'a ekleyin:
VITE_GA_ID=UA-XXXXXXXXX-X
```

## 📚 Faydalı Linkler

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#vercel)
- [Vercel CLI Commands](https://vercel.com/docs/cli)
- [Vercel Environment Variables](https://vercel.com/docs/projects/environment-variables)

## 🎯 Sonraki Adımlar

1. **GitHub'a Push Edin**
   ```bash
   git push origin main
   ```

2. **Vercel'de Deploy Edin**
   - vercel.com/new → GitHub repo seçin → Deploy

3. **Custom Domain Ekleyin (İsteğe Bağlı)**
   - DNS ayarlarını yapılandırın
   - Vercel'de domain ekleyin

4. **Monitoring Kurun**
   - Vercel Analytics etkinleştirin
   - Error tracking'i ayarlayın

5. **Continuous Improvement**
   - Performance metrikleri izleyin
   - User feedback toplayın
   - Regular updates yapın

---

**Son Güncelleme**: April 2026
**Vercel Ready**: ✅ Evet
**Deployment Status**: 🟢 Hazır
