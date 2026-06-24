# RideForge — Mimari

## Genel Bakış

RideForge, Uber'ın evrimsel varyantı olarak NestJS + Prisma + PostgreSQL backend ve Next.js App Router frontend ile inşa edilmiştir.

```
┌─────────────┐     NEXT_PUBLIC_API_URL     ┌──────────────────┐
│  Next.js    │ ──────────────────────────► │  NestJS API      │
│  Frontend   │         /api prefix          │  (port 5065)     │
│  (4065)     │ ◄────────────────────────── │                  │
└─────────────┘         JWT Bearer           └────────┬─────────┘
                                                      │
                                                      ▼
                                             ┌──────────────────┐
                                             │  PostgreSQL      │
                                             │  (Prisma ORM)    │
                                             └──────────────────┘
```

## Veritabanı İlişkileri

```
Organization (Mobilite Şirketi) ──┬── Board (Hizmet Bölgesi) ── Column ── Issue (Yolculuk) ──┬── Comment
                                  │                                                         ├── IssueLabel ── Label (Kategori)
                                  ├── TeamMember                                              ├── Dependency (Durak/Rota link)
                                  ├── Sprint (Sürücü Vardiyası) ── SprintIssue                └── Ceremony (Dispatch Review)
                                  ├── TriageRule (Surge Auto-Resolve Kuralları)
                                  └── AuditLog
```

## Backend Modülleri

| Modül | Sorumluluk |
|-------|------------|
| `auth` | JWT login/register, @HttpCode(200) login |
| `triage` | **Mutasyon 1:** Surge şeffaflık inbox, pickup kümeleme, auto-resolve kuralları |
| `cycle-analytics` | **Mutasyon 2:** ETA sızıntı heatmap, accuracy recovery score forecast |
| `dependencies` | **Mutasyon 3:** Rota etki radar, fare blast-radius |
| `boards` | Hizmet bölgesi yönetimi |
| `issues` | Yolculuk kartları |
| `sprints` | Sürücü vardiya planlama |
| `organizations` | Mobilite şirketi CRUD, plan tier limits |
| `settings` | Org ayarları, AI optimizasyon kredileri |
| `dashboard` | Mobility ops KPI istatistikleri |

## API Endpoints (Mutasyonlar)

| Endpoint | Açıklama |
|----------|----------|
| `GET /api/triage/inbox` | Surge şeffaflık kuyruğu |
| `GET /api/cycle-analytics/heatmap` | ETA leak severity heatmap |
| `GET /api/dependencies/radar` | Rota etki grafiği |
| `GET /api/dependencies/blast-radius/:id` | Durak değişikliği cascade etkisi |
| `GET /api/health` | Sağlık kontrolü |

## Tasarım Sistemi

Stitch API project `7831796721821269233` — **Cobalt & Signal**:
- Primary: `#276EF1`
- Secondary: `#FFC043`
- Dark: `#0B0B0B`
- Inter + JetBrains Mono

## Port Yapılandırması

| Servis | Port |
|--------|------|
| Backend | 5065 |
| Frontend | 4065 |

## CORS Yapılandırması

Backend `main.ts` bootstrap fonksiyonunun en üstünde wildcard CORS (`origin: '*'`) aktiftir.

## Deployment Zinciri

1. GitHub Actions CI (backend + frontend build)
2. Provision job: Railway (PostgreSQL + NestJS) + Vercel (Next.js)
3. `NEXT_PUBLIC_API_URL` → `https://rideforge-backend-production.up.railway.app/api`
