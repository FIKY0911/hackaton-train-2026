'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/button';

interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  amount: number;
  description: string;
  date: string;
}

interface InventoryItem {
  id: string;
  itemName: string;
  quantity: number;
  minStock: number;
}

interface PurchaseOrder {
  id: string;
  content: string;
  status: string;
  createdAt: string;
}

interface DashboardData {
  summary: {
    totalIncome: number;
    totalExpense: number;
    balance: number;
  };
  transactions: Transaction[];
  inventory: InventoryItem[];
  lowStockItems: InventoryItem[];
  latestInsight: {
    content: string;
    createdAt: string;
  } | null;
  recentOrders: PurchaseOrder[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/dashboard')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat data dashboard');
        return res.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleRefreshAI = async () => {
    try {
      const res = await fetch('/api/ai/process', { method: 'POST' });
      if (res.ok) {
        // Reload data after AI processing
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-body-md">Memuat data...</div>;
  if (error) return <div className="p-8 text-body-md text-[var(--color-critical)]">{error}</div>;
  if (!data) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-20">
      {/* Wallet Balance Style Summary */}
      <Card variant="product-feature" className="relative overflow-hidden bg-gradient-to-br from-[var(--color-surface-soft)] to-[var(--color-canvas)] border-[var(--color-hairline)] p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <p className="text-body-sm text-[var(--color-charcoal)] mb-1">Total Saldo Bisnis</p>
            <h2 className="text-display-lg text-[var(--color-ink-deep)] tracking-tight">
              {formatCurrency(data.summary.balance)}
              <span className="ml-2 text-heading-sm text-[var(--color-success)]">📈</span>
            </h2>
          </div>
          <div className="flex gap-3">
            <Button variant="primary" size="lg" className="rounded-full shadow-lg shadow-[var(--color-primary)]/20">
              📥 Tambah Kas
            </Button>
            <Button variant="ghost" size="lg" className="rounded-full border-[var(--color-hairline)]">
              📤 Catat Pengeluaran
            </Button>
          </div>
        </div>
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[var(--color-primary)]/5 rounded-full blur-3xl"></div>
      </Card>

      {/* Grid for Actions/Shortcuts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button variant="ghost" className="h-24 flex-col gap-2 border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50">
          <span className="text-2xl">📥</span>
          <span className="text-body-sm-bold">Terima</span>
        </Button>
        <Button variant="ghost" className="h-24 flex-col gap-2 border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50">
          <span className="text-2xl">📝</span>
          <span className="text-body-sm-bold">Request</span>
        </Button>
        <Button variant="ghost" className="h-24 flex-col gap-2 border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50">
          <span className="text-2xl">🔄</span>
          <span className="text-body-sm-bold">Tukar</span>
        </Button>
        <Button variant="ghost" className="h-24 flex-col gap-2 border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50">
          <span className="text-2xl">🏧</span>
          <span className="text-body-sm-bold">Tarik</span>
        </Button>
      </div>

      {/* AI Insight Section - Story Visual Style */}
      <Card className="border-none bg-[var(--color-surface-soft)] p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary)]/20 flex items-center justify-center text-3xl">
            ✨
          </div>
          <div className="flex-1">
            <h3 className="text-subtitle-lg text-[var(--color-primary)] mb-2">Cerita Bisnis Hari Ini</h3>
            <p className="text-body-md text-[var(--color-ink)] leading-relaxed">
              {data.latestInsight?.content || "AI sedang menganalisis data Anda. Terus catat transaksi agar kami bisa memberikan insight yang akurat untuk pertumbuhan bisnis Anda."}
            </p>
          </div>
          <Button 
            variant="outline" 
            className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]"
            onClick={handleRefreshAI}
          >
            Perbarui Insight
          </Button>
        </div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[var(--color-primary)]/5 to-transparent"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Transactions - Clean List */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-subtitle-lg text-[var(--color-ink-deep)]">Transaksi Terakhir</h3>
            <Button variant="link" className="text-[var(--color-primary)]">Lihat Semua</Button>
          </div>
          <Card className="p-0 border-[var(--color-hairline)] bg-transparent overflow-hidden">
            <div className="divide-y divide-[var(--color-hairline)]">
              {data.transactions.length > 0 ? (
                data.transactions.map((t) => (
                  <div key={t.id} className="p-4 flex items-center justify-between hover:bg-[var(--color-surface-soft)] transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${t.type === 'INCOME' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {t.type === 'INCOME' ? '↓' : '↑'}
                      </div>
                      <div>
                        <p className="text-body-md-bold text-[var(--color-ink-deep)]">{t.description}</p>
                        <p className="text-caption text-[var(--color-charcoal)]">{new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</p>
                      </div>
                    </div>
                    <p className={`text-body-md-bold ${t.type === 'INCOME' ? 'text-[var(--color-success)]' : 'text-red-500'}`}>
                      {t.type === 'INCOME' ? '+' : '-'} {formatCurrency(t.amount)}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-[var(--color-charcoal)]">Belum ada transaksi terekam.</div>
              )}
            </div>
          </Card>
        </section>

        {/* Low Stock Alerts - Card Style */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-subtitle-lg text-[var(--color-ink-deep)]">Peringatan Stok</h3>
            <Button variant="link" className="text-[var(--color-primary)]">Inventaris</Button>
          </div>
          <div className="space-y-4">
            {data.lowStockItems.length > 0 ? (
              data.lowStockItems.map((item) => (
                <Card key={item.id} className="p-4 bg-[var(--color-surface-soft)] border-[var(--color-hairline)] flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--color-canvas)] flex items-center justify-center text-xl">
                      📦
                    </div>
                    <div>
                      <p className="text-body-md-bold text-[var(--color-ink-deep)]">{item.itemName}</p>
                      <p className="text-caption text-[var(--color-critical)]">Sisa: {item.quantity} (Batas: {item.minStock})</p>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" className="rounded-full px-4 h-9">
                    Re-order
                  </Button>
                </Card>
              ))
            ) : (
              <Card className="p-12 bg-[var(--color-surface-soft)] border-dashed border-[var(--color-hairline)] flex flex-col items-center justify-center text-center">
                <span className="text-4xl mb-2">✅</span>
                <p className="text-body-md text-[var(--color-charcoal)]">Semua stok aman dan terkendali.</p>
              </Card>
            )}
          </div>
        </section>
      </div>

      {/* Demand Spike Alert (Subfeature) */}
      <section>
        <Card className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-deep)] p-8 border-none text-[var(--color-on-primary)] relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase tracking-wider">⚠ Prediksi Permintaan Tinggi</span>
              </div>
              <h3 className="text-heading-sm mb-2">Lonjakan Permintaan Sirup</h3>
              <p className="text-body-md opacity-90 max-w-xl">
                AI memprediksi kenaikan permintaan sebesar <span className="font-bold">+45%</span> dalam 7 hari menjelang Lebaran. Siapkan stok lebih awal!
              </p>
            </div>
            <Button variant="secondary" className="bg-[var(--color-on-primary)] text-[var(--color-primary)] border-none rounded-full px-8 h-12 text-body-md-bold shadow-xl">
              Lihat Rekomendasi Stok
            </Button>
          </div>
          <div className="absolute bottom-0 right-0 left-0 h-24 opacity-20 pointer-events-none">
            <svg viewBox="0 0 1000 100" className="w-full h-full">
              <path d="M0 80 Q 250 20, 500 80 T 1000 40 L 1000 100 L 0 100 Z" fill="currentColor" />
            </svg>
          </div>
        </Card>
      </section>

      {/* Draft Purchase Orders (PO) Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-subtitle-lg text-[var(--color-ink-deep)]">Draft Pesanan Otomatis (PO)</h3>
          <Button variant="link" className="text-[var(--color-primary)]">Lihat Semua PO</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.recentOrders.length > 0 ? (
            data.recentOrders.map((order) => (
              <Card key={order.id} className="p-6 bg-[var(--color-surface-soft)] border-[var(--color-hairline)] flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div className="px-3 py-1 rounded-full text-[10px] font-bold bg-[var(--color-primary)]/20 text-[var(--color-primary)]">
                    DRAFT PO
                  </div>
                  <span className="text-caption text-[var(--color-charcoal)]">{new Date(order.createdAt).toLocaleDateString('id-ID')}</span>
                </div>
                <p className="text-body-sm text-[var(--color-ink)] line-clamp-4 flex-1 mb-6 italic">
                  "{order.content}"
                </p>
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" className="flex-1 rounded-full text-xs">Kirim WA</Button>
                  <Button variant="ghost" size="sm" className="rounded-full text-xs border-[var(--color-hairline)]">Edit</Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-[var(--color-charcoal)] bg-[var(--color-surface-soft)]/30 rounded-[24px] border border-dashed border-[var(--color-hairline)]">
              Belum ada draft pesanan otomatis. AI akan membuat draft saat stok kritis.
            </div>
          )}
        </div>
      </section>

      {/* Jargon-Free Translator (Subfeature) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-[var(--color-surface-soft)] p-8 border-[var(--color-hairline)]">
          <h3 className="text-subtitle-lg text-[var(--color-primary)] mb-4">Kamus Bisnis Sederhana</h3>
          <div className="space-y-4">
            <div className="p-4 bg-[var(--color-canvas)] rounded-xl border border-[var(--color-hairline)]">
              <p className="text-body-sm-bold text-[var(--color-ink-deep)] mb-1">Cash Flow Mismatch</p>
              <p className="text-body-sm text-[var(--color-charcoal)]">Uang yang masuk lebih lambat dibanding uang yang harus Anda keluarkan.</p>
            </div>
            <div className="p-4 bg-[var(--color-canvas)] rounded-xl border border-[var(--color-hairline)]">
              <p className="text-body-sm-bold text-[var(--color-ink-deep)] mb-1">Net Profit</p>
              <p className="text-body-sm text-[var(--color-charcoal)]">Jumlah uang yang benar-benar menjadi keuntungan setelah semua biaya dibayar.</p>
            </div>
          </div>
        </Card>

        {/* Chat-to-Ledger Simulation */}
        <Card className="bg-[var(--color-surface-soft)] p-8 border-[var(--color-hairline)] flex flex-col">
          <h3 className="text-subtitle-lg text-[var(--color-primary)] mb-4">Simulasi Chat-to-Ledger</h3>
          <div className="flex-1 bg-[var(--color-canvas)] rounded-2xl p-4 shadow-inner border border-[var(--color-hairline)] space-y-4">
            <div className="flex justify-start">
              <div className="bg-[var(--color-surface-soft)] text-[var(--color-ink)] p-3 rounded-2xl rounded-tl-none text-body-sm max-w-[80%]">
                Jual kopi 5 gelas total 75000
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-[var(--color-primary)] text-[var(--color-on-primary)] p-3 rounded-2xl rounded-tr-none text-body-sm max-w-[80%] font-medium">
                ✅ Transaksi berhasil dicatat!
              </div>
            </div>
            <div className="pt-2 border-t border-[var(--color-hairline)]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse"></span>
                <span className="text-caption text-[var(--color-charcoal)]">Telegram Aktif & Terhubung</span>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
