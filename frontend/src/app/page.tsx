import Link from 'next/link';
import { Layers, Store, Sparkles, GitBranch, Shield, TrendingUp, ArrowRight, Check } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'Kanal Çakışma Inbox', desc: 'Trendyol, Amazon, Hepsiburada ve own-store arası stok/fiyat çakışmalarını otomatik kümeleme ile önceliklendirin — Uber\'da built-in yok.' },
  { icon: TrendingUp, title: 'Dönüşüm Sızıntı Heatmap', desc: 'Funnel aşaması × kategori heatmap, leak severity renkleri ve recovery score tahmini — cart abandonment kaybını anında görün.' },
  { icon: GitBranch, title: 'Fiyat Blast Radius', desc: 'Fiyat değişikliğinde bundle, variant ve abonelik SKU\'larında downstream margin etki önizlemesi.' },
  { icon: Shield, title: 'Margin Simulator', desc: 'Fiyat değişikliği öncesi/sonrası kar marjı projeksiyonu — hatalı fiyatlandırmayı önleyin.' },
  { icon: Store, title: 'Multi-Channel Commerce', desc: 'Satış kanalları, ürün katalogları, vardiyalar ve envanter senkronizasyonu tek workspace\'te.' },
  { icon: Layers, title: 'KVKK Uyumlu Denetim İzi', desc: 'Her fiyat değişikliği ve kanal senkronizasyon kararı kayıt altında — kurumsal compliance hazır.' },
];

const plans = [
  { name: 'Başlangıç', price: 'Ücretsiz', period: '', highlight: false, items: ['1 bölge', '3 yolculuk kanalı', 'Temel çakışma inbox', 'Ürün kataloğu', 'E-posta desteği'] },
  { name: 'Pro', price: '₺649', period: '/ay', highlight: true, items: ['Sınırsız kanal', '25 kullanıcı', 'Leak heatmap + recovery score', 'Auto-resolve kuralları', 'AI çözüm kredileri', 'Öncelikli destek'] },
  { name: 'Kurumsal', price: 'Özel', period: '', highlight: false, items: ['Sınırsız kullanıcı', 'Fiyat blast radius', 'SSO/SAML', 'Org analytics lisansı', 'API & webhook', 'Özel hesap yöneticisi'] },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt text-primary-foreground">
              <Layers className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-extrabold">RideForge</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/pricing" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline">Fiyatlandırma</Link>
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Giriş</Link>
            <Link href="/register" className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-cobalt-dark">
              Ücretsiz Başla <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="forge-hero">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/30 bg-cobalt/10 px-3 py-1 text-xs font-medium text-cobalt-light">
            Uber kalitesinde, surge olayı intelligence ile
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-surface-foreground sm:text-6xl">
            Multi-channel mobilite ekipleri için <span className="text-cobalt-light">conflict-aware</span> commerce ops
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            RideForge; kanal çakışma inbox, dönüşüm sızıntı heatmap, fiyat blast radius ve margin simulator&apos;ü
            tek bir premium platformda birleştirir. Uber ve Stripe kalibresinde veri yoğunluğu, tam Türkçe arayüz.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-cobalt-glow hover:bg-cobalt-dark">
              Ücretsiz Başla <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl border border-border px-8 py-3.5 text-base font-semibold text-foreground hover:border-cobalt/40">
              Fiyatlandırma
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-basalt/50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold">Uber&apos;yı aşan üç mutasyon</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Built-in kanal conflict intelligence, conversion leak analysis ve pricing blast radius — app marketplace veya manuel sync gerektirmez.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="surface-card p-6 transition-all hover:border-cobalt/30 hover:shadow-cobalt-glow">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-cobalt/12 text-cobalt-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold">Basit, şeffaf fiyatlandırma</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`surface-card p-8 ${p.highlight ? 'border-cobalt/40 ring-1 ring-cobalt/20' : ''}`}>
                {p.highlight && <span className="mb-4 inline-block rounded-full bg-cobalt/12 px-3 py-1 text-xs font-medium text-cobalt-light">En Popüler</span>}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold">{p.price}</span>
                  <span className="text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-light" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`mt-8 block rounded-lg py-2.5 text-center text-sm font-semibold ${p.highlight ? 'bg-primary text-primary-foreground hover:bg-cobalt-dark' : 'border border-border hover:border-cobalt/40'}`}>
                  Başla
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 RideForge — Mobilite Teknoloji A.Ş. · demo@rideforge.com.tr</p>
      </footer>
    </div>
  );
}
