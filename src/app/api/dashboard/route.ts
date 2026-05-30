import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Authentication disabled: Use the first user found or a default ID
    let user = await prisma.user.findFirst();
    
    if (!user) {
      // Create a default demo user if none exists
      user = await prisma.user.create({
        data: {
          name: 'Demo User',
          email: 'demo@example.com',
          password: 'nopassword',
        }
      });
    }

    const userId = user.id;

    const [transactions, inventory, insights, orders] = await Promise.all([
      prisma.transaction.findMany({
        where: { userId },
        orderBy: { date: 'desc' },
        take: 10,
      }),
      prisma.inventory.findMany({
        where: { userId },
        orderBy: { itemName: 'asc' },
      }),
      prisma.aIInsight.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 1,
      }),
      prisma.purchaseOrder.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

    const allTransactions = await prisma.transaction.findMany({
      where: { userId },
    });

    const totalIncome = allTransactions
      .filter((t) => t.type === 'INCOME')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const totalExpense = allTransactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0);

    const lowStockItems = inventory.filter(item => item.quantity <= item.minStock);

    return NextResponse.json({
      transactions,
      inventory,
      lowStockItems,
      latestInsight: insights[0] || null,
      recentOrders: orders,
      summary: {
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
