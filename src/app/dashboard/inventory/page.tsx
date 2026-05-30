'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

interface InventoryItem {
  id: string;
  itemName: string;
  quantity: number;
  minStock: number;
  price: number;
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    itemName: '',
    quantity: '',
    minStock: '',
    price: '',
  });

  const fetchInventory = async () => {
    try {
      const res = await fetch('/api/inventory');
      if (res.ok) {
        const data = await res.json();
        setInventory(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ itemName: '', quantity: '', minStock: '', price: '' });
        setShowAddForm(false);
        fetchInventory();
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

  if (loading) return <div className="p-8">Memuat stok barang...</div>;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-display-sm text-[var(--color-ink-deep)]">Stok Barang</h1>
        <Button variant="primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Batal' : '+ Tambah Barang'}
        </Button>
      </div>

      {showAddForm && (
        <Card className="bg-[var(--color-surface-soft)] p-6 border-[var(--color-hairline)]">
          <h2 className="text-subtitle-md mb-4">Tambah Barang Baru</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-body-sm-bold mb-1 block">Nama Barang</label>
              <Input
                required
                placeholder="Contoh: Kopi Arabika 1kg"
                value={formData.itemName}
                onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-body-sm-bold mb-1 block">Jumlah Saat Ini</label>
                <Input
                  required
                  type="number"
                  placeholder="10"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                />
              </div>
              <div className="flex-1">
                <label className="text-body-sm-bold mb-1 block">Batas Minimum (Peringatan)</label>
                <Input
                  type="number"
                  placeholder="5"
                  value={formData.minStock}
                  onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-body-sm-bold mb-1 block">Harga Jual / Beli (Rp)</label>
              <Input
                required
                type="number"
                placeholder="15000"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
            <Button variant="primary" type="submit" className="mt-2 self-start">
              Simpan Barang
            </Button>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {inventory.length > 0 ? (
          inventory.map((item) => {
            const isLowStock = item.quantity <= item.minStock;
            return (
              <Card key={item.id} className="p-5 flex flex-col justify-between bg-[var(--color-surface-soft)] border-[var(--color-hairline)] relative overflow-hidden">
                {isLowStock && (
                  <div className="absolute top-0 right-0 bg-[var(--color-warning)] text-[var(--color-on-primary)] text-xs font-bold px-3 py-1 rounded-bl-lg">
                    Stok Menipis
                  </div>
                )}
                <div>
                  <h3 className="text-body-lg-bold text-[var(--color-ink-deep)] mb-1 mt-2">{item.itemName}</h3>
                  <p className="text-caption text-[var(--color-charcoal)] mb-4">{formatCurrency(item.price)}</p>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div>
                    <p className="text-caption text-[var(--color-charcoal)] mb-1">Stok Tersedia</p>
                    <p className={`text-display-sm ${isLowStock ? 'text-[var(--color-warning-strong)]' : 'text-[var(--color-primary)]'}`}>
                      {item.quantity}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 text-xs">Update</Button>
                </div>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full p-12 text-center text-[var(--color-charcoal)] border border-dashed border-[var(--color-hairline)] rounded-[24px]">
            Belum ada barang di inventaris.
          </div>
        )}
      </div>
    </div>
  );
}
