'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  amount: number;
  description: string;
  date: string;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'INCOME',
    category: 'Sales',
    amount: '',
    description: '',
  });

  const fetchTransactions = async () => {
    try {
      const res = await fetch('/api/transactions');
      if (res.ok) {
        const data = await res.json();
        setTransactions(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ type: 'INCOME', category: 'Sales', amount: '', description: '' });
        setShowAddForm(false);
        fetchTransactions();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) return <div className="p-8">Memuat transaksi...</div>;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-display-sm text-[var(--color-ink-deep)]">Transaksi</h1>
        <Button variant="primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Batal' : '+ Transaksi Baru'}
        </Button>
      </div>

      {showAddForm && (
        <Card className="bg-[var(--color-surface-soft)] p-6 border-[var(--color-hairline)]">
          <h2 className="text-subtitle-md mb-4">Tambah Transaksi</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-body-sm-bold mb-1 block">Tipe</label>
                <select
                  className="w-full text-body-md rounded-[var(--radius-lg)] px-[var(--spacing-md)] h-[44px] outline-none bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] focus:border-[var(--color-primary)]"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="INCOME">Pemasukan</option>
                  <option value="EXPENSE">Pengeluaran</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="text-body-sm-bold mb-1 block">Kategori</label>
                <Input
                  required
                  placeholder="Contoh: Penjualan / Bahan Baku"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-body-sm-bold mb-1 block">Jumlah (Rp)</label>
              <Input
                required
                type="number"
                placeholder="50000"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />
            </div>
            <div>
              <label className="text-body-sm-bold mb-1 block">Keterangan</label>
              <Input
                required
                placeholder="Penjualan 5 Kopi Susu"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <Button variant="primary" type="submit" className="mt-2 self-start">
              Simpan Transaksi
            </Button>
          </form>
        </Card>
      )}

      <Card className="p-0 border-[var(--color-hairline)] bg-transparent overflow-hidden">
        <div className="divide-y divide-[var(--color-hairline)]">
          {transactions.length > 0 ? (
            transactions.map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between hover:bg-[var(--color-surface-soft)] transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${t.type === 'INCOME' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                    {t.type === 'INCOME' ? '↓' : '↑'}
                  </div>
                  <div>
                    <p className="text-body-md-bold text-[var(--color-ink-deep)]">{t.description}</p>
                    <p className="text-caption text-[var(--color-charcoal)]">{t.category} • {new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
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
    </div>
  );
}
