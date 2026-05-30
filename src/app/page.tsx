import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/Card';

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 md:px-16 h-20 border-b border-[var(--color-hairline-soft)] bg-[var(--color-surface-soft)]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[var(--color-primary)] rounded-xl flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/20">
            <span className="text-[var(--color-on-primary)] font-bold text-xl">S</span>
          </div>
          <span className="text-body-md-bold text-[var(--color-ink-deep)] text-xl tracking-tight">SakuUsaha AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-body-sm font-medium hover:text-[var(--color-primary)] transition-colors">Fitur</Link>
          <Link href="#ai" className="text-body-sm font-medium hover:text-[var(--color-primary)] transition-colors">Teknologi AI</Link>
          <Link href="/dashboard">
            <Button variant="primary" size="sm" className="px-6">Buka Dashboard</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="px-8 py-20 md:py-32 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[var(--color-primary-soft)] border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-caption-bold uppercase tracking-wider">
          Asisten Bisnis UMKM Berbasis AI
        </div>
        <h1 className="text-display-lg md:text-hero-display text-[var(--color-ink-deep)] mb-8 max-w-5xl leading-[1.1]">
          Kelola Bisnis dengan Mudah, <span className="text-[var(--color-primary)]">Cukup Bicara.</span>
        </h1>
        <p className="text-subtitle-md md:text-subtitle-lg text-[var(--color-charcoal)] mb-12 max-w-3xl">
          Catat transaksi via chat, biarkan AI menganalisis keuntungan, dan dapatkan prediksi stok otomatis. Semudah mengirim pesan WhatsApp.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button variant="primary" size="lg" className="w-full sm:w-auto px-10 h-14 text-body-md-bold shadow-xl shadow-[var(--color-primary)]/20">
              Mulai Gunakan Dashboard
            </Button>
          </Link>
        </div>

        {/* Dashboard Preview Mockup */}
        <div className="mt-20 w-full max-w-5xl relative">
          <div className="absolute inset-0 bg-[var(--color-primary)]/10 blur-[120px] rounded-full"></div>
          <Card className="relative bg-[var(--color-surface-soft)] border-[var(--color-hairline)] p-2 rounded-[32px] overflow-hidden shadow-2xl">
            <div className="bg-[var(--color-canvas)] rounded-[24px] overflow-hidden aspect-[16/9] flex items-center justify-center">
               <div className="text-[var(--color-primary)] text-heading-md font-bold opacity-50">Dashboard Preview</div>
            </div>
          </Card>
        </div>

        {/* Features Grid */}
        <div id="features" className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <Card variant="product-feature" className="flex flex-col items-start text-left bg-[var(--color-surface-soft)] border-[var(--color-hairline)] hover:border-[var(--color-primary)]/50 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/10 mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              💬
            </div>
            <h3 className="text-heading-sm mb-4 text-[var(--color-ink-deep)]">Input Chat AI</h3>
            <p className="text-body-md text-[var(--color-charcoal)]">
              Catat "jual kopi 3 gelas 45rb" dan sistem akan otomatis mencatatnya ke pembukuan Anda.
            </p>
          </Card>
          <Card variant="product-feature" className="flex flex-col items-start text-left bg-[var(--color-surface-soft)] border-[var(--color-hairline)] hover:border-[var(--color-primary)]/50 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/10 mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              📈
            </div>
            <h3 className="text-heading-sm mb-4 text-[var(--color-ink-deep)]">Laporan Otomatis</h3>
            <p className="text-body-md text-[var(--color-charcoal)]">
              AI menerjemahkan angka rumit menjadi insight bisnis yang mudah dipahami setiap harinya.
            </p>
          </Card>
          <Card variant="product-feature" className="flex flex-col items-start text-left bg-[var(--color-surface-soft)] border-[var(--color-hairline)] hover:border-[var(--color-primary)]/50 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/10 mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              📦
            </div>
            <h3 className="text-heading-sm mb-4 text-[var(--color-ink-deep)]">Prediksi Stok</h3>
            <p className="text-body-md text-[var(--color-charcoal)]">
              Dapatkan peringatan sebelum stok habis dan buat draft pesanan otomatis ke supplier.
            </p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-hairline-soft)] bg-[var(--color-surface-soft)] py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
              <span className="text-[var(--color-on-primary)] font-bold">S</span>
            </div>
            <span className="text-body-md-bold text-[var(--color-ink-deep)]">SakuUsaha AI</span>
          </div>
          <p className="text-body-sm text-[var(--color-charcoal)]">
            © 2026 SakuUsaha AI. Dibuat untuk UMKM Indonesia yang lebih cerdas.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-caption text-[var(--color-charcoal)] hover:text-[var(--color-primary)]">Privacy Policy</Link>
            <Link href="#" className="text-caption text-[var(--color-charcoal)] hover:text-[var(--color-primary)]">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
