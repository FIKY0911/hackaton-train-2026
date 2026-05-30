import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 1. Create or get Demo User (no auth, so password is just a placeholder)
  const user = await prisma.user.upsert({
    where: { email: 'demo@sakuusaha.ai' },
    update: {},
    create: {
      email: 'demo@sakuusaha.ai',
      name: 'Budi Pengusaha',
      password: '-',
    },
  });

  // 2. Seed Inventory (with minStock for low-stock alerts)
  await prisma.inventory.deleteMany({ where: { userId: user.id } });
  await prisma.inventory.createMany({
    data: [
      { userId: user.id, itemName: 'Kopi Arabika',   quantity: 5,  minStock: 10, price: 15000 },
      { userId: user.id, itemName: 'Susu UHT',       quantity: 2,  minStock: 5,  price: 18000 },
      { userId: user.id, itemName: 'Gula Pasir',     quantity: 50, minStock: 20, price: 12000 },
      { userId: user.id, itemName: 'Sirup Vanilla',  quantity: 3,  minStock: 6,  price: 45000 },
      { userId: user.id, itemName: 'Roti Tawar',     quantity: 8,  minStock: 10, price: 14000 },
      { userId: user.id, itemName: 'Keripik Singkong', quantity: 25, minStock: 10, price: 8000 },
    ],
  });

  // 3. Seed Transactions (with category)
  await prisma.transaction.deleteMany({ where: { userId: user.id } });
  await prisma.transaction.createMany({
    data: [
      { userId: user.id, type: 'INCOME',  category: 'Sales',    amount: 45000,  description: 'Penjualan Kopi 3 Gelas',     date: new Date() },
      { userId: user.id, type: 'INCOME',  category: 'Sales',    amount: 30000,  description: 'Penjualan Roti Bakar',       date: new Date() },
      { userId: user.id, type: 'EXPENSE', category: 'Supplies', amount: 150000, description: 'Beli Bahan Baku Mingguan',   date: new Date() },
      { userId: user.id, type: 'INCOME',  category: 'Sales',    amount: 120000, description: 'Catering Kantor',            date: new Date() },
      { userId: user.id, type: 'EXPENSE', category: 'Supplies', amount: 45000,  description: 'Beli Sirup Vanilla 1 Botol', date: new Date() },
      { userId: user.id, type: 'INCOME',  category: 'Sales',    amount: 80000,  description: 'Penjualan Keripik 10 Bungkus', date: new Date() },
    ],
  });

  // 4. Seed AI Insight
  await prisma.aIInsight.deleteMany({ where: { userId: user.id } });
  await prisma.aIInsight.create({
    data: {
      userId: user.id,
      type: 'DAILY',
      content:
        'Penjualan Anda meningkat 15% minggu ini! Produk kopi menjadi penyumbang pendapatan terbesar dengan kontribusi 42% dari total penjualan.\n\nNamun, stok Kopi Arabika dan Susu UHT sudah di bawah batas aman. Disarankan untuk segera melakukan pemesanan ulang agar tidak kehilangan peluang penjualan saat jam sibuk.',
    },
  });

  // 5. Seed Auto Draft Purchase Orders
  await prisma.purchaseOrder.deleteMany({ where: { userId: user.id } });
  await prisma.purchaseOrder.createMany({
    data: [
      {
        userId: user.id,
        status: 'DRAFT',
        content:
          'Halo Pak Budi,\n\nSaya ingin melakukan pemesanan:\n\n- Kopi Arabika 20 kg\n- Susu UHT 10 Dus\n\nMohon informasi ketersediaan barang dan estimasi pengiriman.\n\nTerima kasih.',
      },
      {
        userId: user.id,
        status: 'DRAFT',
        content:
          'Halo Bu Sari,\n\nSaya perlu restock bahan berikut:\n\n- Sirup Vanilla 5 Botol\n- Roti Tawar 10 Bungkus\n\nTolong diproses hari ini ya.\n\nTerima kasih.',
      },
    ],
  });

  console.log('✅ Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
