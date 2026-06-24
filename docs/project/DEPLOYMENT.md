# RideForge — Deployment Kılavuzu

## Canlı URL'ler

| Servis | URL |
|--------|-----|
| Frontend (Vercel) | https://rideforge.vercel.app |
| Backend API (Railway) | https://rideforge-backend-production.up.railway.app/api |

## Gerekli GitHub Actions Secrets (Organizasyon Seviyesi)

| Secret | Açıklama |
|--------|----------|
| `GH_PAT` | GitHub repo erişimi |
| `RAILWAY_API_TOKEN` | Railway proje oluşturma |
| `VERCEL_TOKEN` | Vercel proje oluşturma |
| `JWT_SECRET` | JWT imzalama anahtarı |

> Repository-level deployment secrets kullanılamaz. `GITHUB_` prefix'i yasaktır.

## Yerel Geliştirme

```bash
# Backend
cd backend
cp .env.example .env
# DATABASE_URL, JWT_SECRET doldur
npm install --legacy-peer-deps
npx prisma migrate dev
npm run db:seed
npm run start:dev  # port 5065

# Frontend
cd frontend
cp .env.example .env
# NEXT_PUBLIC_API_URL=http://localhost:5065/api
npm install
npm run dev  # port 4065
```

## Production Ortam Değişkenleri

### Backend (Railway)
- `DATABASE_URL` — PostgreSQL internal URL
- `JWT_SECRET` — Güvenli random string
- `PORT=8080`
- `FRONTEND_URL=https://rideforge.vercel.app`

### Frontend (Vercel)
- `NEXT_PUBLIC_API_URL=https://rideforge-backend-production.up.railway.app/api`

## Harici Entegrasyon Placeholder'ları

Tam production aktivasyonu için `.env.example` dosyalarına şu credential'lar sağlanmalıdır:

| Değişken | Amaç | Faz |
|----------|------|-----|
| `STRIPE_SECRET_KEY` | Ödeme gateway | Kısa vade |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook | Kısa vade |
| `OPENAI_API_KEY` | AI çözüm kredileri | Orta vade |
| `SMTP_HOST/USER/PASS` | E-posta bildirimleri | Orta vade |

## Demo Hesap

- E-posta: `demo@rideforge.com.tr`
- Şifre: `demo123456`
