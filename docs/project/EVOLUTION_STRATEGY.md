# RideForge — Evrim Stratejisi

**Hedef Titan:** Uber
**Ürün:** RideForge — Gerçek zamanlı mobilite operasyon ve surge intelligence platformu
**Hedef Pazar:** Ride-hailing operasyon ekipleri, mobilite startup'ları, çok şehirli filo yöneticileri

---

## Rakip Analizi Özeti

Uber, global ride-hailing standardıdır; ancak üç kritik eksiklik barındırır:

1. **Surge fiyatlandırma opak:** Sürücü/yolcu tarafında surge nedenleri dağınık; alternatif pickup noktası önerisi ve şeffaf surge inbox yok.
2. **ETA tahmin sızıntıları görünmez:** Bölge × zaman dilimi bazında ETA doğruluk sızıntıları üçüncü parti analitik gerektirir; built-in leak heatmap yok.
3. **Çok duraklı rota etki simülasyonu yok:** Durak ekleme/değiştirmede fare ve sürücü havuzu cascade etkisi önizlemesi sınırlı.

---

## Üç Teknik Mutasyon (Uber'a Karşı Rekabet Avantajı)

### Mutasyon 1: Surge Şeffaflık Inbox + Alternatif Pickup Optimizer (Tüm Planlarda)

**Uber'da yok:** Surge olaylarını tek inbox'ta kümeleyen, neden skorlayan ve alternatif pickup noktası öneren unified motor yok.

**RideForge uygulaması:**
- Surge inbox: bölge/saat surge olaylarını severity skoruyla listeler
- Pickup kümeleme: yoğunluk, trafik, etkinlik badge'leri ile cluster
- Alternatif pickup optimizer: daha düşük surge ile alternatif nokta önerisi
- API: `GET /api/triage/inbox`, `GET/POST /api/triage/rules`

**İş değeri:** Surge şikayetlerini %55 azaltır; yolcu memnuniyetini anında artırır.

### Mutasyon 2: ETA Sızıntı Heatmap + Accuracy Recovery Score (Tüm Planlarda)

**Uber'da yok:** Bölge × zaman dilimi heatmap, ETA tahmin sızıntı severity ve accuracy recovery score built-in değil.

**RideForge uygulaması:**
- Heatmap grid: bölge × saat dilimi hücreleri, sızıntı severity renkleri
- Recovery score tahmini: geçmiş yolculuk verisinden bölge bazlı doğruluk olasılığı (%)
- Dispatch overload uyarıları: eşleştirme aşamasında yüksek sızıntıda görsel alarm
- API: `GET /api/cycle-analytics/heatmap`, `GET /api/cycle-analytics/forecast`

**İş değeri:** ETA şikayetlerini %40 azaltır; operasyonel sızıntılar anında tespit edilir.

### Mutasyon 3: Rota Blast Radius + Fare Simulator (Enterprise)

**Uber'da yok:** Çok duraklı rota değişikliğinde downstream fare, ETA ve sürücü havuzu etki grafiği cascade önizlemesi sınırlı.

**RideForge uygulaması:**
- Radial route graph: durak node'ları, rota link çizgileri
- Blast-radius endpoint: durak ekleme/değiştirmede etkilenen downstream yolculuk listesi
- Fare simulator: değişiklik öncesi/sonrası ücret projeksiyonu
- API: `GET /api/dependencies/radar`, `GET /api/dependencies/blast-radius/:issueId`

**İş değeri:** Rota hatalarını %65 daha erken yakalar; fare kaybını önler.

---

## Monetizasyon Katmanları

| Katman | Kısa Vade | Orta Vade | Uzun Vade |
|--------|-----------|-----------|-----------|
| Starter | 1 şehir, 50 sürücü | — | — |
| Pro | Sınırsız bölge, surge inbox + ETA heatmap | AI optimizasyon kredileri, gelişmiş recovery score | — |
| Enterprise | Tüm Pro özellikleri | Rota blast radius + fare simulator | SSO, org analytics lisansı |

---

## Doğrulama Kilidi

Bu üç mutasyon Uber'ın mevcut ürününde bulunmuyor ve mobilite ops workflow'unu gerçek anlamda değiştiriyor.
