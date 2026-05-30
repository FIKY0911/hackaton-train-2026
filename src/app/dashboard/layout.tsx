import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      {/* Sidebar */}
      <aside className="w-64 bg-[var(--color-surface-soft)] border-r border-[var(--color-hairline-soft)] flex flex-col">
        <div className="p-6 border-b border-[var(--color-hairline-soft)]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--color-primary)] rounded-md flex items-center justify-center">
              <span className="text-[var(--color-on-primary)] font-bold">S</span>
            </div>
            <span className="text-body-md-bold text-[var(--color-ink-deep)]">SakuUsaha AI</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="block px-4 py-2 text-body-md-bold bg-[var(--color-primary-soft)] text-[var(--color-primary)] rounded-lg">
            🏠 Beranda
          </Link>
          <Link href="/dashboard/transactions" className="block px-4 py-2 text-body-md text-[var(--color-charcoal)] hover:bg-[var(--color-canvas)] rounded-lg">
            📂 Transaksi
          </Link>
          <Link href="/dashboard/inventory" className="block px-4 py-2 text-body-md text-[var(--color-charcoal)] hover:bg-[var(--color-canvas)] rounded-lg">
            📦 Stok Barang
          </Link>
          <Link href="/dashboard/ai-reports" className="block px-4 py-2 text-body-md text-[var(--color-charcoal)] hover:bg-[var(--color-canvas)] rounded-lg">
            📊 Laporan AI
          </Link>
        </nav>

        <div className="p-4 border-t border-[var(--color-hairline-soft)]">
          <Link href="/" className="block px-4 py-2 text-body-sm text-[var(--color-charcoal)] hover:bg-[var(--color-canvas)] rounded-lg">
            ← Kembali ke Beranda
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-[var(--color-surface-soft)] border-b border-[var(--color-hairline-soft)] flex items-center justify-between px-8">
          <h1 className="text-subtitle-lg text-[var(--color-ink-deep)]">Ringkasan Bisnis</h1>
          <div className="flex items-center gap-4">
            <Button variant="primary" size="sm" className="h-9 px-4">+ Transaksi Baru</Button>
            <div className="w-9 h-9 rounded-full bg-[var(--color-hairline)] border border-[var(--color-primary)] flex items-center justify-center text-sm font-bold">
              👤
            </div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
