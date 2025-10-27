# dnot daily – Kişisel Marka Web Sitesi

Bu proje, **dnot daily** markası için hazırlanmış, modern Next.js tabanlı bir tanıtım sitesidir. Sade tasarım, responsive yapısı ve içerik yönetimi kolaylığı ile öne çıkar. Proje Türkçe olarak hazırlanmıştır ve açık/koyu tema desteği sunar.

## Özellikler

* **Next.js 14 & TypeScript** – En güncel App Router mimarisiyle.
* **TailwindCSS** – Esnek ve özelleştirilmiş bir tema (logodan türetilen renk paleti).
* **Framer Motion** – Hafif animasyonlar ve geçişler.
* **İçerik JSON dosyaları** – Biyografi, CV, sertifikalar ve son paylaşımlar kolayca güncellenebilir.
* **İletişim Formu** – Resend API üzerinden mail gönderimi (ENV ile yapılandırılır).
* **SEO** – Temel meta etiketler ve açık grafik ayarları.
* **Açık/Koyu Tema** – Navigasyon üzerinden tema değiştirilebilir.

## Kurulum

Öncelikle projeyi klonlayın ve bağımlılıkları yükleyin:

```bash
pnpm install
# veya
npm install
```

Ardından Tailwind ve Next.js ile geliştirme sunucusunu başlatın:

```bash
pnpm dev
# veya
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini ziyaret ederek uygulamayı görebilirsiniz.

## Yapılandırma

Mail gönderimi için **Resend** servisi kullanılmaktadır. `app/api/contact/route.ts` dosyasında Resend entegrasyonu bulunur. Aşağıdaki ortam değişkenlerini `.env.local` dosyasına tanımlayınız:

```
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM=from@example.com
CONTACT_TO=to@example.com
```

`CONTACT_FROM` – Mail gönderiminde kullanılacak e‑posta adresi. `RESEND_API_KEY` – Resend API anahtarı. `CONTACT_TO` – Formdan gelen e-postaların iletileceği adres.

## İçerikleri Güncelleme

Projede `/content/` klasörü altında JSON dosyaları bulunmaktadır:

* **site.json** – Marka adı, slogan ve CTA metinleri.
* **about.json** – Biyografi, maddeler ve sosyal linkler.
* **cv.json** – Zaman çizelgesi (yıl, pozisyon, kurum, açıklama).
* **certificates.json** – Sertifikalar (başlık, kurum, tarih, doğrulama linki).
* **feeds.json** – Son paylaşımlar için başlık, link ve thumbnail yolları.

Bu dosyalarda değişiklik yaparak içeriklerinizi güncelleyebilirsiniz. Medya dosyalarını `public/` klasörü altına koymayı unutmayın.

## Lisans

Bu proje ticari olmayan kullanım için tasarlanmıştır. Logolar ve görseller ilgili sahiplerine aittir.